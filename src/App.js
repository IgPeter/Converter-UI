import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [file, setFile] = useState();
  const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

  const upload = async () => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await axios.post(
      "http://localhost:8080/api/converter/upload",
      formData,
      {
        responseType: "blob"
      }
    );

    const url =
      window.URL.createObjectURL(
        response.data);

    const link =
      document.createElement("a");

    link.href = url;

    link.download = "questions.xml";

    link.click();
  };

  return (
    <div className="app">

        <header className="header">
            <h1>Besona Word To XML Converter</h1>
            <p>Create Moodle XML question banks from Word documents</p>
        </header>

        <div className="container">

            <div className="upload-card">

                <h2>Upload Word Document</h2>

                <p>
                    Select a .docx file containing your Moodle questions.
                </p>

                <input
                    className="file-input"
                    type="file"
                    accept=".docx"
                    onChange={handleFileChange}
                />

                {file && (
                    <div className="filename">
                        Selected: {file.name}
                    </div>
                )}

                <button
                    className="convert-btn"
                    onClick={upload}
                >
                    Convert To Moodle XML
                </button>

            </div>

        </div>

        <footer className="footer">
            Besona Word To XML Converter
        </footer>

    </div>
);
}

export default App;