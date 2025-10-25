import './App.css';
import React, { useState } from "react";


const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];




function App() {

  const [showPopup, setShowPopup] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [currentSchema, setCurrentSchema] = useState("");

  // Handle adding new schema
  const handleAddSchema = () => {
    if (!currentSchema) return;

    const schema = schemaOptions.find((opt) => opt.value === currentSchema);
    setSelectedSchemas([...selectedSchemas, schema]);
    setCurrentSchema(""); // reset dropdown
  };

  // Handle schema change inside blue box dropdown
  const handleSchemaChange = (index, newValue) => {
    const newSchema = schemaOptions.find((opt) => opt.value === newValue);
    const updatedSchemas = [...selectedSchemas];
    updatedSchemas[index] = newSchema;
    setSelectedSchemas(updatedSchemas);
  };

  // Get options excluding already selected
  const getAvailableOptions = (excludeValue) => {
    const selectedValues = selectedSchemas.map((s) => s.value);
    return schemaOptions.filter(
      (opt) => !selectedValues.includes(opt.value) || opt.value === excludeValue
    );
  };

  // Handle save to server
  const handleSaveSegment = () => {
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((s) => ({ [s.value]: s.label })),
    };
    console.log("Sending data to server:", payload);
    alert("Segment saved! Check console for JSON output.");
    setShowPopup(false);
    setSegmentName("");
    setSelectedSchemas([]);
  };
  return (
    <div className="App" style={{display:"flex",alignItems:"center", padding: "40px", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", display: "block", width: "200px", marginRight: "auto", marginLeft: "auto", textAlign: "center", border: "1px solid", padding: "20px", borderRadius: "10px" }}>
        <h2>Segment Builder</h2>
        <button
          onClick={() => setShowPopup(!showPopup)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Save segment
        </button>
      </div>

      {showPopup && (
        <div
          style={{
            // position: "fixed",
            // top: 0,
            // left: 0,
            // right: 0,
            // bottom: 0,
            // background: "rgba(0,0,0,0.4)",
            // display: "flex",
            // justifyContent: "center",
            // alignItems: "center",
            width: "450px",
            marginRight: "auto",
            marginLeft: "auto",
            border: "1px solid",
            padding: "20px",
            borderRadius: "10px",
            background: "#fff",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "10px",
            }}
          >
            <h3>Save Segment</h3>

            {/* Segment name input */}
            <div style={{ marginBottom: "15px" }}>
              <label>Segment Name:</label>
              <input
                type="text"
                placeholder="Enter segment name"
                value={segmentName}
                onChange={(e) => setSegmentName(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                }}
              />
            </div>

            {/* Schema dropdown */}
            <div style={{ marginBottom: "10px" }}>
              <label>Add schema to segment:</label>
              <select
                value={currentSchema}
                onChange={(e) => setCurrentSchema(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                }}
              >
                <option value="">-- Select schema --</option>
                {getAvailableOptions().map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Add new schema link */}
            <button
              onClick={handleAddSchema}
              style={{
                color: "#1976d2",
                background: "none",
                border: "none",
                cursor: "pointer",
                marginBottom: "15px",
              }}
            >
              + Add new schema
            </button>

            {/* Blue box area */}
            <div
              style={{
                background: "#e3f2fd",
                padding: "10px",
                borderRadius: "8px",
                minHeight: "60px",
                marginBottom: "15px",
              }}
            >
              {selectedSchemas.map((schema, index) => (
                <div key={index} style={{ marginBottom: "8px" }}>
                  <select
                    value={schema.value}
                    onChange={(e) =>
                      handleSchemaChange(index, e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "6px",
                      border: "1px solid #ccc",
                      borderRadius: "5px",
                    }}
                  >
                    {getAvailableOptions(schema.value).map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div style={{ textAlign: "right" }}>
              <button
                onClick={() => setShowPopup(false)}
                style={{
                  marginRight: "10px",
                  padding: "8px 15px",
                  border: "1px solid #999",
                  borderRadius: "5px",
                  background: "#f5f5f5",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSegment}
                style={{
                  padding: "8px 15px",
                  backgroundColor: "#1976d2",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Save the segment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
