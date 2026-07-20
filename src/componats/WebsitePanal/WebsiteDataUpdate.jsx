import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useNavigate } from "react-router-dom"
function WebsiteDataUpdate() {
  const { id } = useParams();
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const [productType, setProductType] = useState([]);
  const [fileTypes, setFileType] = useState([]);

  const [formData, setFormData] = useState({
    Name: "",
    ProductTypeId: "",
    ShortDescription: "",
    Descrption: "",
    SEOTitle: "",
    SEOSubTitle: "",
    SEODescription: "",
    IsActive1: true,
  });

  const [documents, setDocuments] = useState([
    {
      SrNo: null,
      Images: null,
      Path: "",
      Path1: "",
      Title: "",
      AltTag: "",
      DocumentTypeId: null,
      DocExtensionId: null,
      IsActive: true,
      IsHighLight: false,
      IsNew: true,
      StartDate: "",
      EndDate: "",
    },
  ]);

  // ================= INIT =================
  useEffect(() => {
    loadProductType();
    loadFileType();
    if (id) loadById(id);
  }, [id]);

  // ================= FileType TYPE =================
  const loadFileType = async () => {
    try {
      const res = await axios.get(
        "https://api.ainaindia.org/api/DropDown/GetMastertype?id=17"
      );

      const data = res.data?.$values || res.data?.data || res.data || [];
      setFileType(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("File TYPE ERROR:", error);
    }
  };


  // ================= PRODUCT TYPE =================
  const loadProductType = async () => {
    try {
      const res = await axios.get(
        "https://api.ainaindia.org/api/DropDown/GetMastertype?id=15"
      );

      const data = res.data?.$values || res.data?.data || res.data || [];
      setProductType(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("PRODUCT TYPE ERROR:", error);
    }
  };

  // ================= GET BY ID =================
  const loadById = async (id) => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://api.ainaindia.org/api/Website/GetById/${id}`
      );

      const data = res.data?.data;
      if (!data) return;
console.log("DATA:", data);
console.log("DOCUMENTS:", data.productCategoryDocumentGets);
      // FORM
      setFormData({
        Name: data.name || "",
        ProductTypeId: data.productTypeId || "",
        ShortDescription: data.shortDescription || "",
        Descrption: data.descrption || "",
        SEOTitle: data.seoTitle || "",
        SEOSubTitle: data.seoSubTitle || "",
        SEODescription: data.seoDescription || "",
        IsActive1: data.isActive1 === 1 || data.isActive1 === true,
      });

      // DOCUMENTS
 // ================= DOCUMENTS (FIXED SAFE VERSION) =================
    const docs = Array.isArray(data.productCategoryDocumentGets)
      ? data.productCategoryDocumentGets
      : [];

    setDocuments(
      docs.map((doc) => ({
        SrNo: doc.srNo || "",
        Images: null,

        // safe fallback
        Path: doc.path || "",
        Path1: doc.path1 || "",

        Title: doc.title || "",
        AltTag: doc.altTag || "",

        DocExtensionId: doc.docExtensionId || "",
        DocumentTypeId: doc.documentTypeId || "",

        IsActive: doc.isActive === 1 || doc.isActive === true,
        IsHighLight: doc.isHighLight === 1 || doc.isHighLight === true,
        IsNew: doc.isNew === 1 || doc.isNew === true,

        StartDate: doc.startDate ? doc.startDate.split("T")[0] : "",
        EndDate: doc.endDate ? doc.endDate.split("T")[0] : "",
      }))
    )
    } catch (error) {
      console.log("GET BY ID ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= FORM =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  // ================= DOCUMENT =================
  const handleDocumentChange = (index, e) => {
    const { name, value, files, type, checked } = e.target;

    const updated = [...documents];

    if (type === "file") {
      updated[index][name] = files[0];
    } else if (type === "checkbox") {
      updated[index][name] = checked;
    } else {
      updated[index][name] = value;
    }

    setDocuments(updated);
  };

  // ================= ADD =================
  const addMoreDocument = () => {
    setDocuments([
      ...documents,
      {
        SrNo: null,
        Images: null,
        Path: "",
        Path1: "",
        Title: "",
        AltTag: "",
        DocumentTypeId: null,
        DocExtensionId: null,
        IsActive: true,
        IsHighLight: false,
        IsNew: true,
        StartDate: "",
        EndDate: "",
      },
    ]);
  };

  // ================= REMOVE =================
  const removeDocument = (index) => {
    const updated = [...documents];
    updated.splice(index, 1);
    setDocuments(updated);
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const form = new FormData();

      form.append("Name", formData.Name || "");
      form.append("ProductTypeId", formData.ProductTypeId || "");
      form.append("ShortDescription", formData.ShortDescription || "");
      form.append("Descrption", formData.Descrption || "");
      form.append("SEOTitle", formData.SEOTitle || "");
      form.append("SEOSubTitle", formData.SEOSubTitle || "");
      form.append("SEODescription", formData.SEODescription || "");
      form.append("IsActive1", formData.IsActive1 ? 1 : 0);

      documents.forEach((doc, i) => {
        if (doc.SrNo)
          form.append(`ProductCategoryDocuments[${i}].SrNo`, doc.SrNo || "");

        if (doc.Images) {
          form.append(`ProductCategoryDocuments[${i}].Images`, doc.Images);
        } else {
          form.append(`ProductCategoryDocuments[${i}].Path`, doc.Path || "");
        }

        if (doc.Path)
          form.append(`ProductCategoryDocuments[${i}].Path`, doc.Path);

        if (doc.Path1)
          form.append(`ProductCategoryDocuments[${i}].Path1`, doc.Path1);

        form.append(`ProductCategoryDocuments[${i}].Title`, doc.Title || "");
        form.append(`ProductCategoryDocuments[${i}].AltTag`, doc.AltTag || "");
        form.append(`ProductCategoryDocuments[${i}].DocumentTypeId`, doc.DocumentTypeId || "");
        form.append(`ProductCategoryDocuments[${i}].DocExtensionId`, doc.DocExtensionId || "");

        form.append(`ProductCategoryDocuments[${i}].IsActive`, doc.IsActive ? 1 : 0);
        form.append(`ProductCategoryDocuments[${i}].IsHighLight`, doc.IsHighLight ? 1 : 0);
        form.append(`ProductCategoryDocuments[${i}].IsNew`, doc.IsNew ? 1 : 0);

        form.append(`ProductCategoryDocuments[${i}].StartDate`, doc.StartDate || "");
        form.append(`ProductCategoryDocuments[${i}].EndDate`, doc.EndDate || "");
      });

      const url = `https://api.ainaindia.org/api/Website/Update/${id}`;
      const method = "PUT";

      const res = await fetch(url, { method, body: form });

      const result = await res.json();

      alert(res.ok ? (id ? "Updated" : "Created") : "Error");
      navigate("/websitesdatalist")
      console.log(result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


  // ================= UI (COL-MD RESTORED) =================
  return (
    <div className="content-wrapper">
      <div className="row">
        <div className="col-md-12 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
                style={{
                  background: "linear-gradient(90deg, #0d6efd, #6610f2)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}
              >
                Update Website Data
              </h4>


              <form onSubmit={handleSubmit}>

                <div className="row">

                  {/* PRODUCT TYPE */}
                  <div className="col-md-6 mb-3">
                    <label>Product Type</label>
                    <select
                      name="ProductTypeId"
                      value={formData.ProductTypeId}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="">Select Product Type</option>
                      {productType.map((item, i) => (
                        <option key={i} value={item.id || item.Id}>
                          {item.name || item.Name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* TITLE */}
                  <div className="col-md-6 mb-3">
                    <label>Title</label>
                    <input
                      name="Name"
                      value={formData.Name}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  {/* SHORT */}
                  <div className="col-md-12 mb-3">
                    <label>Short Description</label>

                    <CKEditor
                      editor={ClassicEditor}
                      data={formData.ShortDescription}
                      onChange={(event, editor) => {
                        setFormData((prev) => ({
                          ...prev,
                          ShortDescription: editor.getData(),
                        }));
                      }}
                    />
                  </div>
                  {/* DESCRIPTION */}
                  <div className="col-md-12 mb-3">
                    <label>Description</label>
                    <CKEditor
                      editor={ClassicEditor}
                      data={formData.Descrption}
                      onChange={(event, editor) => {
                        setFormData((p) => ({
                          ...p,
                          Descrption: editor.getData(),
                        }));
                      }}
                    />
                  </div>
                  {/* SEO TITLE */}
                  <div className="col-md-6 mb-3">
                    <label>SEO Title</label>
                    <input
                      name="SEOTitle"
                      value={formData.SEOTitle}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  {/* SEO SUB */}
                  <div className="col-md-6 mb-3">
                    <label>SEO Sub Title</label>
                    <input
                      name="SEOSubTitle"
                      value={formData.SEOSubTitle}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  {/* SEO DESC */}
                  <div className="col-md-6 mb-3">
                    <label>SEO Description</label>

                    <CKEditor
                      editor={ClassicEditor}
                      data={formData.SEODescription}
                      onChange={(event, editor) => {
                        setFormData((prev) => ({
                          ...prev,
                          SEODescription: editor.getData(),
                        }));
                      }}
                    />

                  </div>

                </div>


                {/* ACTIVE */}

                <div className="col-md-2 mb-3">

                  <label>
                    Is Active
                  </label>

                  <div>


                    <input
                      type="checkbox"
                      name="IsActive1"
                      checked={formData.IsActive1}
                      onChange={handleChange}
                    />
                  </div>

                </div>
                <hr />

                {/* DOCUMENTS */}
                <h4>Documents</h4>

                <button
                  type="button"
                  className="btn btn-primary mb-3"
                  onClick={addMoreDocument}
                >
                  Add More
                </button>

                {documents.map((doc, index) => (


                  <div key={index} className="border p-3 mb-3">
                    <h5>
                      Document {index + 1}
                    </h5>
                    <div className="row">

                      <div className="col-md-4 mb-2">
                        <label>Sr.No</label>
                        <input
                          type="text"
                          name="SrNo"
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />
                      </div>


                      <div className="col-md-4 mb-3">
                        <label>File Type</label>
                        <select
                          name="DocExtensionId"
                          value={doc.DocExtensionId}
                          onChange={(e) => handleDocumentChange(index, e)}
                          className="form-control"
                        >
                          <option value="">Select file Type</option>
                          {fileTypes.map((item, i) => (
                            <option key={i} value={item.id || item.Id}>
                              {item.name || item.Name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {doc.DocExtensionId == 51 ? (
                        <div className="col-md-4 mb-3">
                          <label>Text Value</label>
                          <input
                            type="text"
                            name="Path1"
                            value={doc.Path1 || ""}
                            onChange={(e) => handleDocumentChange(index, e)}
                            className="form-control"
                          />
                        </div>
                      ) : (
                        <div className="col-md-4 mb-3">
                          <label>Upload File</label>
                          <input
                            type="file"
                            name="Images"
                            onChange={(e) => handleDocumentChange(index, e)}
                            className="form-control"
                          />
                          <input
                            type="text"
                            name="Path"
                            value={doc.Path || ""}
                            className="form-control"
                          />
                        </div>
                      )}



                      <div className="col-md-4 mb-2">
                        <label>Title</label>
                        <input
                          name="Title"
                          value={doc.Title}
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />
                      </div>

                      <div className="col-md-4 mb-2">
                        <label>Alt Tag</label>
                        <input
                          name="AltTag"
                          value={doc.AltTag}
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />
                      </div>

                      <div className="col-md-4 mb-2">
                        <label>Start Date</label>
                        <input
                          type="date"
                          name="StartDate"
                          value={doc.StartDate}
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />
                      </div>

                      <div className="col-md-4 mb-2">
                        <label>End Date</label>
                        <input
                          type="date"
                          name="EndDate"
                          value={doc.EndDate}
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />
                      </div>

                      {/* CHECKBOX */}
                      <div className="col-md-12 d-flex gap-3 mt-2">

                        <label>
                          <input
                            type="checkbox"
                            name="IsActive"
                            checked={doc.IsActive}
                            onChange={(e) =>
                              handleDocumentChange(index, e)
                            }
                          /> Active
                        </label>

                        <label>
                          <input
                            type="checkbox"
                            name="IsHighLight"
                            checked={doc.IsHighLight}
                            onChange={(e) =>
                              handleDocumentChange(index, e)
                            }
                          /> Highlight
                        </label>

                        <label>
                          <input
                            type="checkbox"
                            name="IsNew"
                            checked={doc.IsNew}
                            onChange={(e) =>
                              handleDocumentChange(index, e)
                            }
                          /> New
                        </label>

                      </div>

                      <div className="col-md-12 mt-2">
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => removeDocument(index)}
                        >
                          Remove
                        </button>
                      </div>

                    </div>
                  </div>
                ))}

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="btn btn-success"
                  disabled={loading}
                >
                  {loading ? "Saving..." : id ? "Update" : "Submit"}
                </button>

              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WebsiteDataUpdate;