import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import "./css/kyc.css";
import axios from "axios";
import { Chip } from "@mui/material";

export default function KYC() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    address: "",
    personalImage: null,
    stateOfOrigin: "",
    nationality: "",
    nin: "",
    idType: "",
    idImage: null,
    guarantor1Name: "",
    guarantor1Email: "",
    guarantor1Address: "",
    guarantor1Relationship: "",
    guarantor2Name: "",
    guarantor2Email: "",
    guarantor2Address: "",
    guarantor2Relationship: "",
  });

  const [riderId, setRiderId] = useState("");
  const [message, setMessage] = useState("");
  const [kycStatus, setKycStatus] = useState(null);
//   const [adminRemark, setAdminRemark] = useState("");
  const [previewIdImage, setPreviewIdImage] = useState(null);
  const [previewPersonalImage, setPreviewPersonalImage] = useState(null);

    useEffect(() => {
      const fetchSession = async () => {
        try {
        const sessionRes = await axios.get("http://localhost:5000/api/riders/session", {
            withCredentials: true,
        });

        const { id, name } = sessionRes.data.rider;
        setRiderId(id);
        setFormData((prev) => ({ ...prev, name }));
        } catch (error) {
        console.error("❌ Error fetching session:", error);
      }
    };

    fetchSession();
    }, []);

   // Get KYC status
     useEffect(() => {
        const fetchKycStatus = async () => {
        if (!riderId) return;

        try {
            const res = await axios.get(`http://localhost:5000/api/riders/kyc-status/${riderId}`);
            if (res.data.success) {
            setKycStatus(res.data.status);
            }
        } catch (err) {
            console.error("KYC status fetch error:", err);
        }
        };

        fetchKycStatus();
    }, [riderId]);

    const handleChange = (e) => {
      const { name, value, files } = e.target;
        if (files) {
        const file = files[0];
        setFormData((prev) => ({ ...prev, [name]: file }));

        const previewUrl = URL.createObjectURL(file);
        if (name === "personalImage") setPreviewPersonalImage(previewUrl);
        if (name === "idImage") setPreviewIdImage(previewUrl);
        } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const data = new FormData();
    data.append("riderId", riderId);
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      const res = await axios.post("http://localhost:5000/api/riders/submit-kyc", data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      setMessage(res.data.message);
      if (res.data.success) {
        setKycStatus("pending");
      }
    } catch (error) {
      console.error("❌ KYC submission failed:", error);
      setMessage("An error occurred while submitting your form. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="kyc-container">
        <h4>🛵 Rider KYC Submission</h4>
        {kycStatus ? (
            <Chip
            label={
                kycStatus === "approved"
                ? "KYC Approved"
                : kycStatus === "rejected"
                ? "KYC Rejected, please submit all details correctly and make sure the image are visible/clear"
                : "KYC Pending, wait for the admin to verify it."
            }
            color={
                kycStatus === "approved"
                ? "success"
                : kycStatus === "rejected"
                ? "error"
                : "warning"
            }
            variant="outlined"
            />
        ) : (
            <Chip label="Loading KYC..." color="default" variant="outlined" />
        )}
        
        {message && <div className="form-message">{message}</div>}

        {(kycStatus !== "approved" && kycStatus !== "pending") && (
          <form className="kyc-form" onSubmit={handleSubmit}>
            <h5>Stage 1: Personal Information</h5>
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
            <input type="text" name="address" placeholder="Residential Address" value={formData.address} onChange={handleChange} required />

            <label>Upload Personal Photo</label>
            <input type="file" name="personalImage" accept="image/*" onChange={handleChange} required />
            {previewPersonalImage && <img src={previewPersonalImage} className="preview-image" alt="Personal" />}

            <input type="text" name="stateOfOrigin" placeholder="State of Origin" value={formData.stateOfOrigin} onChange={handleChange} required />
            <input type="text" name="nationality" placeholder="Nationality" value={formData.nationality} onChange={handleChange} required />
            <input type="text" name="nin" placeholder="NIN Number" value={formData.nin} onChange={handleChange} required />

            <label>ID Type</label>
            <select name="idType" value={formData.idType} onChange={handleChange} required>
              <option value="">-- Select ID Type --</option>
              <option value="NIN">NIN</option>
              <option value="Passport">Passport</option>
              <option value="Driver's License">Driver's License</option>
              <option value="Other">Other</option>
            </select>

            <label>Upload ID Document</label>
            <input type="file" name="idImage" accept="image/*" onChange={handleChange} required />
            {previewIdImage && <img src={previewIdImage} className="preview-image" alt="ID" />}

            <hr />
            <h5>Stage 2: Guarantor Details</h5>

            <h6>Guarantor 1</h6>
            <input type="text" name="guarantor1Name" placeholder="Name" value={formData.guarantor1Name} onChange={handleChange} required />
            <input type="email" name="guarantor1Email" placeholder="Email" value={formData.guarantor1Email} onChange={handleChange} required />
            <input type="text" name="guarantor1Address" placeholder="Address" value={formData.guarantor1Address} onChange={handleChange} required />
            <input type="text" name="guarantor1Relationship" placeholder="Relationship" value={formData.guarantor1Relationship} onChange={handleChange} required />

            <h6>Guarantor 2</h6>
            <input type="text" name="guarantor2Name" placeholder="Name" value={formData.guarantor2Name} onChange={handleChange} required />
            <input type="email" name="guarantor2Email" placeholder="Email" value={formData.guarantor2Email} onChange={handleChange} required />
            <input type="text" name="guarantor2Address" placeholder="Address" value={formData.guarantor2Address} onChange={handleChange} required />
            <input type="text" name="guarantor2Relationship" placeholder="Relationship" value={formData.guarantor2Relationship} onChange={handleChange} required />

            <button type="submit" className="submit-btn">Submit KYC</button>
          </form>
        )}
      </div>
    </Layout>
  );
}