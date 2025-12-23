import { useState, useEffect } from "react";

function TableApp() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: "", address: "", age: "", city: "" });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('usersData');
    if (savedData) {
      setUsers(JSON.parse(savedData));
    }
    setLoading(false);
  }, []);

  // Save to localStorage whenever users array changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('usersData', JSON.stringify(users));
    }
  }, [users, loading]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) 
      newErrors.email = "Valid email required";
    if (!formData.age || formData.age < 18 || formData.age > 100) 
      newErrors.age = "Age must be 18-100";
    if (!formData.city.trim()) newErrors.city = "City is required";
    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (editingId) {
      // Update existing user
      setUsers(users.map(user => 
        user.id === editingId 
          ? { ...formData, id: editingId, age: parseInt(formData.age) }
          : user
      ));
      setEditingId(null);
    } else {
      // Add new user - auto-generate unique ID
      const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
      const newUser = {
        id: newId,
        ...formData,
        age: parseInt(formData.age),
        createdAt: new Date().toISOString()
      };
      setUsers([...users, newUser]);
    }

    // Reset form
    setFormData({ name: "", address: "", age: "", city: "" });
    setErrors({});
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setFormData({ 
      name: user.name, 
      email: user.email, 
      age: user.age.toString(), 
      city: user.city 
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure? This will delete permanently.")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Delete ALL data? This cannot be undone.")) {
      setUsers([]);
      localStorage.removeItem('usersData');
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    header: {
      textAlign: "center",
      color: "white",
      marginBottom: "10px"
    },
    stats: {
      textAlign: "center",
      color: "#60a5fa",
      fontSize: "18px",
      fontWeight: "600",
      marginBottom: "20px"
    },
    searchBox: {
      width: "100%",
      maxWidth: "400px",
      margin: "0 auto 20px",
      display: "block",
      padding: "12px 20px",
      border: "2px solid #e2e8f0",
      borderRadius: "25px",
      fontSize: "16px"
    },
    formContainer: {
      background: "white",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
      marginBottom: "30px"
    },
    formRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "15px",
      marginBottom: "20px"
    },
    input: {
      padding: "12px 15px",
      border: "2px solid #e2e8f0",
      borderRadius: "8px",
      fontSize: "16px",
      transition: "all 0.3s ease",
      boxSizing: "border-box"
    },
    inputError: {
      borderColor: "#ef4444",
      backgroundColor: "#fef2f2"
    },
    button: {
      padding: "12px 24px",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease"
    },
    addBtn: {
      background: "linear-gradient(135deg, #10b981, #059669)",
      color: "white"
    },
    updateBtn: {
      background: "linear-gradient(135deg, #f59e0b, #d97706)",
      color: "white"
    },
    cancelBtn: {
      background: "#6b7280",
      color: "white",
      marginLeft: "10px"
    },
    clearAllBtn: {
      background: "#ef4444",
      color: "white",
      padding: "10px 20px",
      fontSize: "14px",
      marginLeft: "10px"
    },
    tableContainer: {
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
      overflow: "hidden"
    },
    table: {
      width: "100%",
      borderCollapse: "collapse"
    },
    th: {
      background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
      color: "white",
      padding: "18px 15px",
      textAlign: "left",
      fontWeight: "600"
    },
    td: {
      padding: "15px",
      borderBottom: "1px solid #e5e7eb"
    },
    editBtn: {
      background: "#3b82f6",
      color: "white",
      padding: "8px 12px",
      borderRadius: "6px",
      border: "none",
      cursor: "pointer",
      fontSize: "14px",
      marginRight: "8px"
    },
    deleteBtn: {
      background: "#ef4444",
      color: "white",
      padding: "8px 12px",
      borderRadius: "6px",
      border: "none",
      cursor: "pointer",
      fontSize: "14px"
    },
    emptyState: {
      textAlign: "center",
      padding: "60px 20px",
      color: "#6b7280"
    },
    errorMsg: {
      color: "#dc2626",
      fontSize: "14px",
      marginTop: "5px"
    },
    storageInfo: {
      background: "#eff6ff",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "20px",
      fontSize: "14px",
      color: "#1e40af"
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <h1 style={{...styles.header, color: "white"}}>Loading data...</h1>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>📊 Table app</h1>
      <div style={styles.stats}>
        Total Records: <strong>{users.length}</strong> | 
        Filtered: <strong>{filteredUsers.length}</strong>
      </div>
      
      <div style={styles.storageInfo}>
        💾 Data automatically saved to browser storage. Refreshes survive! Max ~5000 records.
      </div>

      <input
        style={styles.searchBox}
        type="text"
        placeholder="🔍 Search users by name, email or city..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div style={styles.formContainer}>
        <div style={styles.formRow}>
          <div>
            <input
              style={errors.name ? { ...styles.input, ...styles.inputError } : styles.input}
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
            />
            {errors.name && <div style={styles.errorMsg}>{errors.name}</div>}
          </div>
          <div>
            <input
              style={errors.email ? { ...styles.input, ...styles.inputError } : styles.input}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
            />
            {errors.email && <div style={styles.errorMsg}>{errors.email}</div>}
          </div>
          <div>
            <input
              style={errors.age ? { ...styles.input, ...styles.inputError } : styles.input}
              type="number"
              name="age"
              placeholder="Age (18-100)"
              value={formData.age}
              onChange={handleInputChange}
            />
            {errors.age && <div style={styles.errorMsg}>{errors.age}</div>}
          </div>
          <div>
            <input
              style={errors.city ? { ...styles.input, ...styles.inputError } : styles.input}
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleInputChange}
            />
            {errors.city && <div style={styles.errorMsg}>{errors.city}</div>}
          </div>
        </div>
        
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <button 
            style={editingId ? styles.updateBtn : styles.addBtn}
            onClick={handleSubmit}
          >
            {editingId ? "✅ Update User" : "➕ Add User"}
          </button>
          {editingId && (
            <button style={styles.cancelBtn} onClick={() => {
              setEditingId(null);
              setFormData({ name: "", email: "", age: "", city: "" });
              setErrors({});
            }}>
              ❌ Cancel
            </button>
          )}
          <button style={styles.clearAllBtn} onClick={handleClearAll}>
            🗑️ Clear All Data
          </button>
        </div>
      </div>

      <div style={styles.tableContainer}>
        {filteredUsers.length === 0 ? (
          <div style={styles.emptyState}>
            <h3>📭 No users found</h3>
            <p>Add your first user above or adjust search filter</p>
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Age</th>
                <th style={styles.th}>City</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td style={styles.td}><strong>{user.name}</strong></td>
                  <td style={styles.td}>{user.email}</td>
                  <td style={styles.td}>{user.age}</td>
                  <td style={styles.td}>{user.city}</td>
                  <td style={styles.td}>
                    <button style={styles.editBtn} onClick={() => handleEdit(user)}>
                      ✏️ Edit
                    </button>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(user.id)}>
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TableApp;