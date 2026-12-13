window.PendingTemplates = {

    // ================= ADMISSION =================

    admissionTableHeader() {
        return `
            <tr>
                <th>Request ID</th>
                <th>Student ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Batch</th>
                <th>Admission</th>
                <th>Submitted</th>
                <th>Discount</th>
                <th>Pending</th>
                <th>Requested At</th>
                <th>Actions</th>
            </tr>
        `;
    },

    admissionRow(item, actions) {
        const offerName = getConfigurations().OFFER_NAME;
        return `
            <tr>
                <td>${item.requestId}</td>
                <td>${item.studentId ?? "-"}</td>
                <td>${item.fullName?.toUpperCase() ?? "-"}</td>
                <td>${item.mobileNumber ?? "-"}</td>
                <td>${item.batchName ?? "-"}</td>
                <td>${this.formatDate(item.fromDate) ?? "-"}</td>
                <td>
                    <strong class="amount-highlight">
                        ₹${item.submittedAmount ?? 0}
                    </strong><br>
                    
                    ${item.paymentMode ?? "-"}
                    ${item.paymentMode !== "BOTH" ? "" : (item.cashAmount != null && item.cashAmount !== "" ? `<br>Cash: ₹${item.cashAmount}` : "")}
                    ${item.paymentMode !== "BOTH" ? "" : (item.onlineAmount != null && item.onlineAmount !== "" ? `<br>Online: ₹${item.onlineAmount}` : "")}
                    ${item.transactionId ? `<br>${item.transactionId}` : ""}
                    ${(item.offerRedeemed != null && item.offerRedeemed === true) ? `
                        <div class="offer-info">
                            <span class="offer-count">
                                ${escape(offerName)}
                            </span>
                            <small>
                                ${escape("Offer applied")}
                            </small>
                        </div>
                    ` : ""}
                </td>
                <td>₹${item.discount ?? 0}</td>
                <td>₹${item.pendingAmount ?? 0}</td>
                <td>${renderRequestedAt(item.requestedAt)}</td>
                <td>${actions}</td>
            </tr>
        `;
    },

    // ================= FEES =================

    feeTableHeader() {
        return `
            <tr>
                <th>Request ID</th>
                <th>Student ID</th>
                <th>Name</th>
                <th>Batch</th>
                <th>Duration</th>
                <th>Submitted</th>
                <th>Discount</th>
                <th>Pending</th>
                <th>Requested By</th>
                <th>Requested At</th>
                <th>Actions</th>
            </tr>
        `;
    },

    feeRow(item, actions)

 {
     const offerName = getConfigurations().OFFER_NAME;
     return `
            <tr>
                <td>${item.requestId}</td>
                <td>
                    <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                        <strong>${escapeHtml(item.studentId)}</strong>
                    </a>
                </td>
                <td>${(item.lastFullName ?? "-").toUpperCase()}</td>
                <td>${item.batchName ?? "-"}</td>
                <td>
                    <div><strong>From:</strong> ${this.formatDate(item.fromDate) ?? "-"}</div>
                    <div><strong>To:</strong> ${this.formatDate(item.tillDate) ?? "-"}</div>
                </td>
                <td>
                    <strong class="amount-highlight">
                        ₹${item.submittedAmount ?? 0}
                    </strong><br>
                    ${item.paymentMode ?? "-"}
                    ${item.paymentMode !== "BOTH" ? "" : (item.cashAmount != null && item.cashAmount !== "" ? `<br>Cash: ₹${item.cashAmount}` : "")}
                    ${item.paymentMode !== "BOTH" ? "" : (item.onlineAmount != null && item.onlineAmount !== "" ? `<br>Online: ₹${item.onlineAmount}` : "")}
                    ${item.transactionId ? `<br>${item.transactionId}` : ""}
                    ${(item.offerRedeemed != null && item.offerRedeemed === true) ? `
                        <div class="offer-info">
                            <span class="offer-count">
                                ${escape(offerName)}
                            </span>
                            <small>
                                ${escape("Offer applied")}
                            </small>
                        </div>
                    ` : ""}
                </td>
                <td>₹${item.discount ?? 0}</td>
                <td>₹${item.pendingAmount ?? 0}</td>
                <td>${this.getRequestedByDisplay(item)}</td>
            <td>${renderRequestedAt(item.requestedAt)}</td>
            <td>${actions}</td>
            </tr>
        `;
    },

    // ================= SEAT =================

    seatTableHeader() {
        return `
            <tr>
                <th>Request ID</th>
                <th>Student ID</th>
                <th>Name</th>
                <th>Current Seat</th>
                <th>New Seat</th>
                <th>Requested By</th>
                <th>Requested At</th>
                <th>Actions</th>
            </tr>
        `;
    },

    seatRow(item, actions)

 {
        return `
            <tr>
                <td>${item.requestId}</td>
                <td>
                    <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                        <strong>${escapeHtml(item.studentId)}</strong>
                    </a>
                </td>
                <td>${(item.lastFullName ?? "-").toUpperCase()}</td>
                <td>${item.lastFeeSeatNumber ?? "-"}</td>
                <td>${item.seatNumber ?? "-"}</td>
                <td>${this.getRequestedByDisplay(item)}</td>
            <td>${renderRequestedAt(item.requestedAt)}</td>
            <td>${actions}</td>
            </tr>
        `;
    },

    // ================= DETAILS =================

    detailTableHeader() {
        return `
            <tr>
                <th>Request ID</th>
                <th>Student ID</th>
                <th>Current Details</th>
                <th>New Details</th>
                <th>Requested By</th>
                <th>Requested At</th>
                <th>Actions</th>
            </tr>
        `;
    },

    detailRow(item, actions)

 {
        return `
            <tr>
                <td>${item.requestId ?? "-"}</td>
                <td>
                    <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                        <strong>${escapeHtml(item.studentId)}</strong>
                    </a>
                </td>
                <td>${this.formatDetails(item.lastFullName?.toUpperCase(), item.lastMobileNumber, item.lastGuardianNumber, item.lastDateOfBirth, item.lastFatherName, item.lastAadhaarNumber, item.lastLocalAddress, item.lastPermanentAddress)}</td>
                <td>${this.formatDetails(item.fullName?.toUpperCase(), item.mobileNumber, item.guardianNumber, item.dateOfBirth, item.fatherName, item.aadhaarNumber, item.localAddress, item.permanentAddress)}</td>
                <td>${this.getRequestedByDisplay(item)}</td>
            <td>${renderRequestedAt(item.requestedAt)}</td>
            <td>${actions}</td>
            </tr>
        `;
    },

    // ================= ENROLLMENT =================

    enrollmentTableHeader() {
        return `
            <tr>
                <th>Request ID</th>
                <th>Student ID</th>
                <th>Name</th>
                <th>Current Status</th>
                <th>New Status</th>
                <th>Valid Till</th>
                <th>Requested By</th>
                <th>Requested At</th>
                <th>Actions</th>
            </tr>
        `;
    },

    enrollmentRow(item, actions)

 {
        return `
            <tr>
                <td>${item.requestId ?? "-"}</td>
                <td>
                    <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                        <strong>${escapeHtml(item.studentId)}</strong>
                    </a>
                </td>
                <td>${(item.lastFullName ?? "-").toUpperCase()}</td>
                <td>${this.renderStatus(item.lastEnrollmentStatus)}</td>
                <td>${this.renderStatus(item.enrollmentStatus)}</td>
                <td>${this.formatDate(item.lastFeeTillDate)}</td>
                <td>${this.getRequestedByDisplay(item)}</td>
                <td>${renderRequestedAt(item.requestedAt)}</td>
                <td>${actions}</td>
            </tr>
        `;
    },

    // ================= PENDING FEES =================

    pendingFeesTableHeader() {
        return `
        <tr>
            <th>Request ID</th>
            <th>Student ID</th>
            <th>Name</th>
            <th>Previous Pending</th>
            <th>Requested By</th>
            <th>Requested At</th>
            <th>Remarks</th>
            <th>Actions</th>
        </tr>
    `;
    },

    pendingFeesRow(item, actions)
    {
        return `
        <tr>
            <td>${item.requestId ?? "-"}</td>
            <td>
                <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                    <strong>${escapeHtml(item.studentId)}</strong>
                </a>
            </td>
            <td>${(item.lastFullName ?? item.fullName ?? "-").toUpperCase()}</td>
            <td>
                <strong class="amount-highlight">
                    ₹${item.lastFeePendingAmount ?? 0}
                </strong><br>
                ${item.paymentMode ?? "-"}
                ${item.transactionId ? `<br>${item.transactionId}` : ""}
            </td>
            <td>${this.getRequestedByDisplay(item)}</td>
            <td>${renderRequestedAt(item.requestedAt)}</td>
            <td>
                <div class="remarks">${item.remarks ?? "-"}</div>  
            </td>
            <td>${actions}</td>
        </tr>
    `;
    },

    // ================= BATCH =================

    batchTableHeader() {
        return `
        <tr>
            <th>Request ID</th>
            <th>Student ID</th>
            <th>Name</th>
            <th>Current Detail</th>
            <th>New Detail</th>
            <th>Amount</th>
            <th>Requested By</th>
            <th>Requested At</th>
            <th>Remarks</th>
            <th>Actions</th>
        </tr>
    `;
    },

    batchRow(item, actions)

 {
        return `
        <tr>
            <td>${item.requestId ?? "-"}</td>
            <td>
                <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                    <strong>${escapeHtml(item.studentId)}</strong>
                </a>
            </td>
            <td>${(item.lastFullName ?? item.fullName ?? "-").toUpperCase()}</td>
            <td>
                 <div>${this.formatBatchDetails(findBatch(item.lastFeeBatchId).name ?? "-", item.lastFeeSeatNumber ?? "-", item.lastFeeFromDate ?? "-", item.lastFeeTillDate ?? "-")}</div>
            </td>
            <td>
                 <div>${this.formatBatchDetails(item.batchName ?? "-", item.seatNumber ?? "-", item.lastFeeFromDate ?? "-", item.tillDate ?? item.lastFeeTillDate ?? "-")}</div>
            </td>
            <td>
                <strong class="amount-highlight">
                    ₹${item.submittedAmount ?? 0}
                </strong><br>
                ${item.paymentMode ?? "-"}
                ${item.transactionId ? `<br>${item.transactionId}` : ""}
            </td>
            <td>${this.getRequestedByDisplay(item)}</td>
            <td>${renderRequestedAt(item.requestedAt)}</td>
            <td>
                <div class="remarks">${item.remarks ?? "-"}</div>  
            </td>      
            <td>${actions}</td>
        </tr>
    `;
    },

    // ================= ALL REQUEST STATUS =================

    allTableHeader() {
        return `
            <tr>
                <th>Request ID</th>
                <th>Student ID</th>
                <th>Request Data</th>
                <th>Request Type</th>
                <th>Requested By</th>
                <th>Requested At</th>
                <th>Remark</th>
                <th>Requested Status</th>
            </tr>
        `;
    },

allRow(item, actions)

 {
    return `
        <tr>
            <td>${item.requestId ?? "-"}</td>
            <td>
                <a href="/student-details.html?id=${item.studentId}" target="_blank" rel="noopener noreferrer">
                    <strong>${escapeHtml(item.studentId)}</strong>
                </a>
            </td>
            <td>
                <button
                    class="icon-btn"
                    title="View Request Data"
                    onclick="PendingTemplates.viewRequestData(${JSON.stringify(item.requestData).replace(/"/g, '&quot;')})">
                    <i class="fa-solid fa-eye"></i>
                </button>
            </td>

            <td>${item.requestType || "-"}</td>
            <td>${this.getRequestedByDisplay(item)}</td>
            <td>${renderRequestedAt(item.requestedAt)}</td>
            <td>
                <div class="remarks">${item.remarks ?? "-"}</div>  
            </td>
            <td>
                ${this.renderStatus(item.requestStatus || item.status)}
            </td>
        </tr>
    `;
},

    // ================= COMMON =================

    emptyRow(colspan) {
        return `
            <tr>
                <td colspan="${colspan}" style="text-align:center;padding:30px;">
                    No pending requests found.
                </td>
            </tr>
        `;
    },

    actions(requestId, isAdmin, isManager, comments, shouldShowEdit) {
        const hasComments = comments && comments.trim() !== "";
        let html = "";

        if (hasComments) {
            html += `
                <button
                    class="icon-btn comment"
                    title="View Comment"
                    onclick='PendingApprovals.viewComment(${JSON.stringify(comments)})'>
                    <i class="fa-solid fa-triangle-exclamation"></i>
                </button>
            `;
        }

        if (isAdmin) {
            if (!hasComments) {
                if (shouldShowEdit) {
                    html += `
                    <button class="icon-btn view"
                        onclick="PendingApprovals.viewEdit(${requestId})">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                `;
                }
                html += `
                    <button class="icon-btn approve"
                        onclick="PendingApprovals.approveRequest(${requestId})">
                        <i class="fa-solid fa-circle-check"></i>
                    </button>
                `;
                html += `
                    <button class="icon-btn reject"
                        onclick="PendingApprovals.rejectRequest(${requestId})">
                        <i class="fa-solid fa-circle-xmark"></i>
                    </button>
                `;
            }

        } else if (isManager) {

            if (shouldShowEdit) {
                html += `
                    <button class="icon-btn view"
                        onclick="PendingApprovals.viewEdit(${requestId})">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                `;
            }
            html += `
            <button class="icon-btn cancel"
                onclick="PendingApprovals.cancelRequest(${requestId})">
                <i class="fa-solid fa-ban"></i>
            </button>
        `;
        }

        return html;
    },

    // ===== HELPERS =====

renderStatus(status) {
    if (!status) return "-";

    const key = status.toLowerCase();

    const map = {
        active: "status-active",
        pending: "status-pending",
        rejected: "status-rejected",
        approved: "status-approved",
        cancelled: "status-cancelled",
        expired: "status-expired",
        outdated: "status-outdated",
        discontinued: "status-discontinued",
        terminated: "status-terminated"
    };

    const cls = map[key] || "status-default";

    return `
        <span class="status ${cls}">
            ${status.toUpperCase()}
        </span>
    `;
},

    formatDate(value) {
        if (!value) return "-";
        return new Date(value).toLocaleDateString("en-IN");
    },

    formatDetails(name, mobile, guardianNumber, dob, fatherName, aadhaarNumber, localAddress, permanentAddress) {
        return `
            <div><strong>Name:</strong> ${name}</div>
            <div><strong>Mobile:</strong> ${mobile}</div>
            <div><strong>Guardian number:</strong> ${guardianNumber}</div>
            <div><strong>DOB:</strong> ${dob}</div>
            <div><strong>Father name:</strong> ${fatherName}</div>
            <div><strong>Aadhar number:</strong> ${aadhaarNumber}</div>
            <div><strong>Local address:</strong> ${localAddress}</div>
            <div><strong>Permanent address:</strong> ${permanentAddress}</div>
        `;
    },

    formatBatchDetails(batch, seat, fromDate, tillDate) {
        return `
            <div><strong>Batch: </strong>${batch}</div>
            <div><strong>Seat: </strong>${seat}</div>
            <div><strong>From Date: </strong>${fromDate}</div>
            <div><strong>Till Date: </strong>${tillDate}</div>
        `;
    },

    viewRequestData(comment) {
        alert(comment)
    },

    getRequestedByDisplay(item) {
        const role = item.requestedByRole;
        const id = item.requestedBy ?? '-';
        // For any other role, show the role followed by the name in brackets
        if (item.requestedBy === Session.getUserId()) {
            return `<div>You</div>`;
        } else {
            if (role.toUpperCase() === "STUDENT") {
                return `<div>${id}</div>`;
            }
            else {
                return `<div>${role}</div> <div>(${id})</div>`;
            }
        }
    }
};