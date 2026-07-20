import React, { useEffect, useState } from 'react'
import api from '../../api';

function PendingPayment() {
  const [data, setData] = useState([]);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [paymentDate, setPaymentDate] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleFilter = (e) => {
    e.preventDefault();
    loadData();
  };

  // ================= PAGINATION =================
  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.code?.toLowerCase().includes(search.toLowerCase()) ||
    item.email?.toLowerCase().includes(search.toLowerCase()) ||
    item.mobileNo?.toLowerCase().includes(search.toLowerCase()) ||
    item.fatherName?.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount =
    rowsPerPage === "All"
      ? 1
      : Math.ceil(filteredData.length / rowsPerPage);

  const paginatedData =
    rowsPerPage === "All"
      ? filteredData
      : filteredData.slice(
        currentPage * rowsPerPage,
        currentPage * rowsPerPage + rowsPerPage
      );

  // ================= LOAD =================
  const loadData = async () => {
    try {

      const res = await api.get("PaymentDetails/Index?status=17");

      setData(res.data?.data || []);

    } catch (error) {

      console.log(error);

    }
  };
  useEffect(() => {
    loadData();
  }, []);

  const handleCheckbox = (id, checked) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    }
  };
  const confirmMembers = async () => {

    const data = {
      ids: selectedIds,
      paymentDate: paymentDate
    };

    //console.log(data); // Check kya send ho raha hai

    try {

      const response = await api.post(
        "PaymentDetails/SavePayment",
        data
      );

      //alert(response.data.message);

      if (response.data.message === "Payments Saved Successfully") {
        window.location.reload();
      }

    } catch (error) {
      console.log(error);
      console.log(error.response);
    }
  };
  return (
    <div className="col-lg-12">
      <style>{`
    .doc-box {
  width: 100%;
  height: 200px;
  position: relative;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: #f8f8f8;
}

.doc-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.img-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(0,0,0,0.4);  /* dark layer */
  color: #fff;
  font-weight: bold;
  font-size: 16px;
} 
    .form-control {
  color: #333 !important;;
}

.form-control option {
  color: #333 !important;;
} 
 
 
`}</style>

      <div className="card">

        <div className="card-body">

          <h4
            className="card-title text-white p-3 rounded"
            style={{
              background: "linear-gradient(90deg, rgb(255, 111, 15), rgb(255, 146, 72))"
            }}
          >
            Pending Payment List
          </h4>



          {/* BUTTON */}

          <div className="mb-3 d-flex gap-2 align-items-center">

            <input
              type="date"
              className="form-control"
              style={{ width: "180px" }}
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
            />

            <button
              className="btn btn-primary"
              onClick={() => confirmMembers(paymentDate)}
            >
              Confirm
            </button>

          </div>
        </div>
        {/* ✅ ONLY ONE WRAPPER */}
        <div
          style={{
            overflowX: "auto",
            width: "100%"
          }}
        >
          {/* SEARCH + SHOW */}
          <div className="d-flex justify-content-between align-items-center mb-3 mx-2">

            <div style={{ width: "250px" }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search Here..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(0);
                }}
              />
            </div>

            <div className="d-flex align-items-center">

              <span className="me-2">Show</span>

              <select
                className="form-select form-select-sm"
                style={{ width: "90px" }}
                value={rowsPerPage}
                onChange={(e) => {
                  const value =
                    e.target.value === "All"
                      ? "All"
                      : Number(e.target.value);

                  setRowsPerPage(value);
                  setCurrentPage(0);
                }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value="All">All</option>
              </select>

              <span className="ms-2">entries</span>

            </div>

          </div>
          <div className="table-responsive">
            <table className="table table-bordered table-hover"  >

              <thead>
                <tr>
               <th style={{ width: "10px", textAlign: "center" }}>Sr.No.</th>
                  <th>#</th>
                  <th>Member ID</th>
                  <th>Name</th>
                  <th>Father’s Name</th>
                  <th>Email Id</th>
                  <th style={{ width: "40px", textAlign: "center" }}>Mobile No</th>
                  {/* <th>Address</th> */}

                </tr>
              </thead>

              <tbody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <tr key={item.id}>
                      <td>
                        {rowsPerPage === "All"
                          ? index + 1
                          : currentPage * rowsPerPage + index + 1}
                      </td>

                      <td>
                        <input
                          type="checkbox"
                          onChange={(e) =>
                            handleCheckbox(item.id, e.target.checked)
                          }
                        />
                      </td>

                      <td>

                        {item.code}

                      </td>

                      <td>{item.name}</td>
                      <td>{item.fatherName}</td>
                      <td>{item.email}</td>
                      <td>{item.mobileNo}</td>
                      {/* <td>{item.address}</td> */}


                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No Data Found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>

        </div>
      </div>





    </div >
  )
}

export default PendingPayment
