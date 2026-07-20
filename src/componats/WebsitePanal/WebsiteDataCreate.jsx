import { useEffect, useState } from "react";
import axios from "axios";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useNavigate } from "react-router-dom"

export default function WebsiteDataCreate() {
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
    Status: true,
    IsActive1: true,

  });

  const [documents, setDocuments] = useState([
    {
      Images: null,
      Path: "",
      Path1: "",
      Title: "",
      AltTag: "",

      DocExtensionId: null,
      IsActive: true,
      IsHighLight: true,
      IsNew: true,
      StartDate: "",
      EndDate: "",
    },
  ]);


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

  // ================= LOAD PRODUCT TYPE =================

  useEffect(() => {

    loadProductType();
    loadFileType();

  }, []);

  const loadProductType = async () => {

    try {

      const res = await axios.get(
        "https://api.ainaindia.org/api/DropDown/GetMastertype?id=15"
      );

      //console.log("PRODUCT TYPE :", res.data);

      if (Array.isArray(res.data)) {

        setProductType(res.data);

      } else if (res.data.$values) {

        setProductType(res.data.$values);

      } else if (res.data.data) {

        setProductType(res.data.data);
      }

    } catch (error) {

      console.log("LOAD API ERROR :", error);
    }
  };

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ================= DOCUMENT CHANGE =================

  const handleDocumentChange = (index, e) => {

    const { name, value, files, type, checked } = e.target;

    const updatedDocuments = [...documents];

    if (type === "file") {

      updatedDocuments[index][name] = files[0];

    } else if (type === "checkbox") {

      updatedDocuments[index][name] = checked;

    } else {

      updatedDocuments[index][name] = value;
    }

    setDocuments(updatedDocuments);
  };

  // ================= ADD MORE =================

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

        DocExtensionId: null,
        IsActive: true,
        IsHighLight: true,
        IsNew: true,
        StartDate: "",
        EndDate: "",
      },
    ]);
  };

  // ================= REMOVE =================

  const removeDocument = (index) => {

    const updatedDocuments = [...documents];

    updatedDocuments.splice(index, 1);

    setDocuments(updatedDocuments);
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const sendData = new FormData();

      // ================= MAIN FORM =================

      sendData.append("Name", formData.Name || "");

      sendData.append(
        "ProductTypeId",
        formData.ProductTypeId || ""
      );

      sendData.append(
        "ShortDescription",
        formData.ShortDescription || ""
      );

      sendData.append(
        "Descrption",
        formData.Descrption || ""
      );

      sendData.append(
        "SEOTitle",
        formData.SEOTitle || ""
      );

      sendData.append(
        "SEOSubTitle",
        formData.SEOSubTitle || ""
      );

      sendData.append(
        "SEODescription",
        formData.SEODescription || ""
      );


      sendData.append(
        `IsActive1`,
        formData.IsActive1 ? 1 : 0
      );
     sendData.append("Status", 1);

      // ================= DOCUMENTS =================

      documents.forEach((doc, index) => {

        // IMAGE

        if (doc.SrNo) {

          sendData.append(
            `ProductCategoryDocuments[${index}].SrNo`,
            doc.SrNo || null
          );
        }
        if (doc.Images) {

          sendData.append(
            `ProductCategoryDocuments[${index}].Images`,
            doc.Images
          );
        }

        if (doc.Path) {

          sendData.append(
            `ProductCategoryDocuments[${index}].Path`,
            doc.Path
          );
        }
        if (doc.Path1) {

          sendData.append(
            `ProductCategoryDocuments[${index}].Path1`,
            doc.Path1
          );
        }

        // TITLE

        sendData.append(
          `ProductCategoryDocuments[${index}].Title`,
          doc.Title || ""
        );

        // ALT TAG

        sendData.append(
          `ProductCategoryDocuments[${index}].AltTag`,
          doc.AltTag || ""
        );

        // DOCUMENT TYPE ID


        // DocExtensionId ID

        sendData.append(
          `ProductCategoryDocuments[${index}].DocExtensionId`,
          doc.DocExtensionId || ""
        );

        // ACTIVE

        sendData.append(
          `ProductCategoryDocuments[${index}].IsActive`,
          doc.IsActive ? 1 : 0
        );

        // HIGHLIGHT

        sendData.append(
          `ProductCategoryDocuments[${index}].IsHighLight`,
          doc.IsHighLight ? 1 : 0
        );

        // NEW

        sendData.append(
          `ProductCategoryDocuments[${index}].IsNew`,
          doc.IsNew ? 1 : 0
        );

        // START DATE

        sendData.append(
          `ProductCategoryDocuments[${index}].StartDate`,
          doc.StartDate || ""
        );

        // END DATE

        sendData.append(
          `ProductCategoryDocuments[${index}].EndDate`,
          doc.EndDate || ""
        );
      });

      // ================= DEBUG =================

      for (let pair of sendData.entries()) {

        console.log(pair[0], pair[1]);
      }

      // ================= API =================

      const response = await fetch(
        "https://api.ainaindia.org/api/Website/Create",
        {
          method: "POST",
          body: sendData,
        }
      );

      const result = await response.json();

      console.log("API RESULT :", result);

      if (response.ok) {

        alert("Data Created Successfully");
        navigate("/websitesdatalist")
      } else {

        console.log("VALIDATION ERROR :", result.errors);

        alert("Validation Error");
      }

    } catch (error) {

      console.log("SUBMIT ERROR :", error);

      alert("Something went wrong");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="content-wrapper">

      <div className="row">

        <div className="col-md-12 grid-margin stretch-card">

          <div className="card">

            <div className="card-body">
              <h4 className="card-title text-white p-3 rounded d-flex align-items-center"
                style={{
                  background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}
              >
                Website Data Create
              </h4>


              <form onSubmit={handleSubmit}>

                <div className="row">

                  {/* PRODUCT TYPE */}

                  <div className="col-md-6 mb-3">

                    <label>
                      Product Type
                    </label>

                    <select
                      name="ProductTypeId"
                      value={formData.ProductTypeId}
                      onChange={handleChange}
                      className="form-control"
                    >

                      <option value="">
                        Select Product Type
                      </option>

                      {productType.map((item, index) => (

                        <option
                          key={index}
                          value={item.id || item.Id}
                        >
                          {item.name || item.Name}
                        </option>

                      ))}

                    </select>

                  </div>

                  {/* TITLE */}

                  <div className="col-md-6 mb-3">

                    <label>
                      Title
                    </label>

                    <input
                      type="text"
                      name="Name"
                      value={formData.Name}
                      onChange={handleChange}
                      className="form-control"
                    />

                  </div>

                  {/* SHORT DESCRIPTION */}

                  <div className="col-md-6 mb-3">

  <label>
    Short Description
  </label>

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

                    <label>
                      Description
                    </label>

                    <CKEditor
                      editor={ClassicEditor}
                      data={formData.Descrption}
                      onChange={(event, editor) => {

                        const data = editor.getData();

                        setFormData({
                          ...formData,
                          Descrption: data,
                        });
                      }}
                    />

                  </div>

                  {/* SEO TITLE */}

                  <div className="col-md-6 mb-3">

                    <label>
                      SEO Title
                    </label>

                    <input
                      type="text"
                      name="SEOTitle"
                      value={formData.SEOTitle}
                      onChange={handleChange}
                      className="form-control"
                    />

                  </div>

                  {/* SEO SUB TITLE */}

                  <div className="col-md-6 mb-3">

                    <label>
                      SEO Sub Title
                    </label>

                    <input
                      type="text"
                      name="SEOSubTitle"
                      value={formData.SEOSubTitle}
                      onChange={handleChange}
                      className="form-control"
                    />

                  </div>

                  {/* SEO DESCRIPTION */}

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

                </div>

                <hr />

                {/* DOCUMENT SECTION */}

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <h4>
                    Documents
                  </h4>

                  <button
                    type="button"
                    onClick={addMoreDocument}
                    className="btn btn-primary"
                  >
                    Add More
                  </button>

                </div>

                {documents.map((doc, index) => (

                  <div
                    className="border p-3 rounded mb-4"
                    key={index}
                  >

                    <div className="d-flex justify-content-between mb-3">

                      <h5>
                        Document {index + 1}
                      </h5>

                      {documents.length > 1 && (

                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => removeDocument(index)}
                        >
                          Remove
                        </button>

                      )}

                    </div>

                    <div className="row">

                      {/* IMAGE */}

                      <div className="col-md-4 mb-3">

                        <label>
                          SrNo
                        </label>

                        <input
                          type="number"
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
                        </div>
                      )}

                      {/* TITLE */}

                      <div className="col-md-4 mb-3">

                        <label>
                          Title
                        </label>

                        <input
                          type="text"
                          name="Title"
                          value={doc.Title}
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />

                      </div>

                      {/* ALT TAG */}

                      <div className="col-md-4 mb-3">

                        <label>
                          Alt Tag
                        </label>

                        <input
                          type="text"
                          name="AltTag"
                          value={doc.AltTag}
                          onChange={(e) =>
                            handleDocumentChange(index, e)
                          }
                          className="form-control"
                        />

                      </div>

                      {/* START DATE */}

                      <div className="col-md-4 mb-3">

                        <label>
                          Start Date
                        </label>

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

                      {/* END DATE */}

                      <div className="col-md-4 mb-3">

                        <label>
                          End Date
                        </label>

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

                      {/* ACTIVE */}

                      <div className="col-md-2 mb-3">

                        <label>
                          Is Active
                        </label>

                        <div>

                          <input
                            type="checkbox"
                            name="IsActive"
                            checked={doc.IsActive}
                            onChange={(e) =>
                              handleDocumentChange(index, e)
                            }
                          />

                        </div>

                      </div>

                      {/* HIGHLIGHT */}

                      <div className="col-md-2 mb-3">

                        <label>
                          Is Highlight
                        </label>

                        <div>

                          <input
                            type="checkbox"
                            name="IsHighLight"
                            checked={doc.IsHighLight}
                            onChange={(e) =>
                              handleDocumentChange(index, e)
                            }
                          />

                        </div>

                      </div>

                      {/* NEW */}

                      <div className="col-md-2 mb-3">

                        <label>
                          Is New
                        </label>

                        <div>

                          <input
                            type="checkbox"
                            name="IsNew"
                            checked={doc.IsNew}
                            onChange={(e) =>
                              handleDocumentChange(index, e)
                            }
                          />

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-success"
                >

                  {loading ? "Submitting..." : "Submit"}

                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}