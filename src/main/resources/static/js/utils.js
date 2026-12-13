/**
 * utils.js
 * Common utility functions.
 */

/**
 * Redirect to login page.
 */

/**
 * Escape HTML.
 */
function escapeHtml(value) {

    const div = document.createElement("div");

    div.textContent =
        value == null
            ? ""
            : String(value);

    return div.innerHTML;

}

/**
 * Format date as dd/MM/yyyy.
 */
function formatDate(dateString) {

    if (!dateString) {
        return "-";
    }

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return dateString;
    }

    const day =
        String(date.getDate())
            .padStart(2, "0");

    const month =
        String(date.getMonth() + 1)
            .padStart(2, "0");

    const year =
        date.getFullYear();

    return `${day}/${month}/${year}`;

}

function formatHiddenDob(dateString) {

    if (!dateString) {
        return "-";
    }

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return dateString;
    }

    const day = String(date.getDate()).padStart(2, "0");

    return `${day}/**/****`;
}

function formatHiddenMobileNumber(mobileNumber) {

    if (!mobileNumber) {
        return "-";
    }

    const mobile = String(mobileNumber);

    if (mobile.length !== 10) {
        return mobile;
    }

    return `${mobile[0]}*${mobile[2]}*${mobile[4]}*${mobile[6]}*${mobile[8]}*`;
}

function formatHiddenAadhaarNumber(aadhaarNumber) {

    if (!aadhaarNumber) {
        return "-";
    }

    const aadhaar = String(aadhaarNumber).replace(/\s/g, "");

    return aadhaar
        .split("")
        .map((digit, index) => index % 2 === 0 ? digit : "*")
        .join("");
}

function formatHiddenAddress(address) {

    if (!address) {
        return "-";
    }

    return address
        .split("")
        .map((ch, index) => {

            if (ch === " ") {
                return " ";
            }

            return index % 2 === 0 ? ch : "*";
        })
        .join("");
}

/**
 * Format amount.
 */
function formatCurrency(amount) {

    return Number(amount ?? 0)
        .toLocaleString("en-IN");

}


/**
 * GET request returning HTML.
 */
async function fetchHtml(url) {

    const response = await fetch(url, {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store"
    });

    if (response.status === 401) {
        Session.redirectToLogin();
        return null;
    }

    if (!response.ok) {
        throw new Error(
            `HTTP ${response.status}`
        );
    }

    return await response.text();

}

/**
 * Convert HTML string to template.
 */
function createTemplate(html) {

    const template =
        document.createElement("template");

    template.innerHTML = html;

    template.content
        .querySelectorAll("script")
        .forEach(script => script.remove());

    return template;

}

/**
 * Load HTML into a container.
 */
async function loadHtmlView(
    containerId,
    url
) {

    const container =
        document.getElementById(containerId);

    if (!container) {
        return;
    }

    const html =
        await fetchHtml(url);

    if (!html) {
        return;
    }

    const template =
        createTemplate(html);

    container.replaceChildren(
        template.content.cloneNode(true)
    );

}

function toCommaSeparated(requestData) {
    let data = {};

    try {
        data = typeof requestData === "string"
            ? JSON.parse(requestData)
            : requestData || {};
    } catch (e) {
        console.error("Invalid JSON:", requestData);
        return "";
    }

    return [
        (data.fullName).toUpperCase(),
        data.mobileNumber,
        data.guardianNumber
    ]
    .filter(Boolean)   // remove null/undefined
    .join(", ");
}

function validateDob(dob) {

    if (!dob) {
        throw new Error("Date of Birth is required.");
    }

    const dobDate = new Date(dob);
    const minimum = new Date("1980-01-01");
    const today = new Date();

    if (dobDate < minimum) {
        throw new Error("Date of Birth cannot be before 01/01/1980.");
    }

    if (dobDate > today) {
        throw new Error("Date of Birth cannot be in the future.");
    }

    let age = today.getFullYear() - dobDate.getFullYear();

    const monthDiff = today.getMonth() - dobDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < dobDate.getDate())
    ) {
        age--;
    }

    if (age < 10 || age > 80) {
        throw new Error("Student age must be between 10 and 80 years.");
    }
}

function validateMobile(mobile) {

    if (!mobile) {
        throw new Error("Mobile Number is required.");
    }

    if (!/^[6-9][0-9]{9}$/.test(mobile)) {
        throw new Error("Enter a valid 10 digit Mobile Number.");
    }
}

function validateGuardian(mobile, guardian) {

    if (!guardian) {
        return;
    }

    if (!/^[6-9][0-9]{9}$/.test(guardian)) {
        throw new Error("Enter a valid Guardian Number.");
    }

    if (guardian === mobile) {
        throw new Error("Guardian Number cannot be same as Mobile Number.");
    }
}

function validateAadhaar(aadhaar) {

    if (!aadhaar) {
        throw new Error("Aadhaar Number is required.");
    }

    if (!/^\d{12}$/.test(aadhaar)) {
        throw new Error("Enter a valid 12 digit Aadhaar Number.");
    }
}

function validateAddress(address, field) {

    if (!address || address.trim() === "") {
        throw new Error(field + " is required.");
    }

    if (address.trim().length < 10) {
        throw new Error(field + " should contain at least 10 characters.");
    }
}

function validateMembershipDates(from, till) {

    if (!from) {
        throw new Error("Membership From date is required.");
    }

    if (!till) {
        throw new Error("Membership Till date is required.");
    }

    const parseDate = (value) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            throw new Error(`Invalid date: ${value}`);
        }

        const [year, month, day] = value.split("-").map(Number);
        return new Date(Date.UTC(year, month - 1, day));
    };

    const fromDate = parseDate(from);
    const tillDate = parseDate(till);

    const today = new Date();
    const todayDate = new Date(Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    ));

    const minimumDate = new Date(Date.UTC(1980, 0, 1));

    const maximumTillDate = new Date(todayDate);
    maximumTillDate.setUTCFullYear(maximumTillDate.getUTCFullYear() + 1);

    // Same date
    if (fromDate.getTime() === tillDate.getTime()) {
        throw new Error("Membership From and Till date cannot be the same.");
    }

    // Minimum allowed From date
    if (fromDate < minimumDate) {
        throw new Error("Membership From date cannot be before 01/01/1980.");
    }

    // From date cannot be in the future
    if (fromDate > todayDate) {
        throw new Error("Membership From date cannot be in the future.");
    }

    // Till must be after From
    if (tillDate < fromDate) {
        throw new Error("Membership Till date cannot be before Membership From date.");
    }

    // Till cannot be before today
    if (tillDate < todayDate) {
        throw new Error("Membership Till date cannot be before today.");
    }

    // Till cannot exceed one year from today
    if (tillDate > maximumTillDate) {
        throw new Error("Membership Till date cannot be more than one year from today.");
    }

    return true;
}

function validatePositiveNumber(value, fieldName) {
    value = String(value ?? "").trim();

    if (value === "") {
        throw new Error(`${fieldName} is required.`);
    }

    const number = Number(value);

    if (isNaN(number)) {
        throw new Error(`${fieldName} must be a valid number.`);
    }

    if (number <= 0) {
        throw new Error(`${fieldName} must be greater than 0.`);
    }

    return number;
}

function validateNumber(value, fieldName) {
    value = String(value ?? "").trim();

    if (value === "") {
        throw new Error(`${fieldName} is required.`);
    }

    const number = Number(value);

    if (isNaN(number)) {
        throw new Error(`${fieldName} must be a valid number.`);
    }

    if (number < 0) {
        throw new Error(`${fieldName} cannot be less than 0.`);
    }

    return number;
}

function printPayload(payload) {
    const content = Object.entries(payload)
        .map(([key, value]) => {
            let displayValue = value;

            if (key === "batchId") {
                const batch = getBatches().find(b => b.id === value);
                displayValue = batch?.batchName ?? batch?.name ?? value;
            }

            if (key === "seatId") {
                const seat = getSeats().find(s => s.id === value);
                displayValue = seat?.seatNumber ?? value;
            }

            const label = key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, c => c.toUpperCase());

            return `${label.padEnd(20)} : ${displayValue ?? "-"}`;
        })
        .join("\n");

    return `Please review the changes before updating.

${content}

Do you want to continue?`;
}

function getDateDifferenceInDays(fromDate, toDate) {
    const from = new Date(fromDate);
    const to = new Date(toDate);

    from.setHours(0, 0, 0, 0);
    to.setHours(0, 0, 0, 0);
    return Math.floor((to - from) / (1000 * 60 * 60 * 24));
}

function getUpdatedEnrollment(fromDate, toDate, enrollmentStatus, daysForOutdated) {
    const diffDays = getDateDifferenceInDays(fromDate, toDate)
    const isExpired = (diffDays < 0 && (enrollmentStatus === "ACTIVE"));
    const isOutdated = (diffDays < -(daysForOutdated) && (enrollmentStatus === "ACTIVE"));
    if (enrollmentStatus === "TERMINATED" || enrollmentStatus === "DISCONTINUED" || enrollmentStatus === "EXPIRED" || enrollmentStatus === "OUTDATED") {
        return enrollmentStatus
    } else if (isOutdated) {
        return "OUTDATED"
    }else if (isExpired) {
        return "EXPIRED"
    } else {
        return "ACTIVE"
    }
}

function calculateMembershipDays(fromDate, tillDate) {
    if (!fromDate || !tillDate) {
        return 0;
    }

    const from = new Date(fromDate + "T00:00:00");
    const till = new Date(tillDate + "T00:00:00");

    if (till < from) {
        return 0;
    }

    // Every month = exactly 30 days
    return (
        (till.getFullYear() - from.getFullYear()) * 360 +
        (till.getMonth() - from.getMonth()) * 30 +
        (till.getDate() - from.getDate())
    );
}

function calculateTotalFee(baseAmount, membershipDays) {

    baseAmount = Number(baseAmount || 0);
    membershipDays = Number(membershipDays || 0);

    if (baseAmount <= 0 || membershipDays <= 0) {
        return 0;
    }

    const dailyFee =
        baseAmount / 30;

    return membershipDays * dailyFee;
}

function addOneMonth(date) {
    const result = new Date(date);
    const day = result.getDate();
    // Prevent month overflow
    result.setDate(1);
    result.setMonth(result.getMonth() + 1);
    const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
    result.setDate(Math.min(day, lastDay));
    return result;
}

function parseLocalDate(dateValue) {
    if (!dateValue) return null;

    if (dateValue instanceof Date) {
        return new Date(
            dateValue.getFullYear(),
            dateValue.getMonth(),
            dateValue.getDate()
        );
    }

    const value = String(dateValue).trim();

    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const [year, month, day] = value.split("-").map(Number);
        return new Date(year, month - 1, day);
    }

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
        const [day, month, year] = value.split("/").map(Number);
        return new Date(year, month - 1, day);
    }

    return null;
}

function formatInputDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function renderRequestedAt(value) {
    if (!value) return "-";

    const d = new Date(value);

    return `
            <div>${d.toLocaleDateString("en-IN")}</div>
            <div style="font-size:12px;color:#666;">
                ${d.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    })}
            </div>
        `;
}

function formatWarningLevel(level) {
    const map = {
        FIRST_WARNING: "First Warning",
        SECOND_WARNING: "Second Warning",
        FINAL_WARNING: "Final Warning"
    };

    return map[level] ?? level ?? "-";
}

function formatWarningCategory(category) {
    const map = {
        DISCIPLINE: "Discipline",
        TIMING: "Timing",
        ATTENDANCE: "Attendance",
        NOISE: "Noise",
        MISCONDUCT: "Misconduct",
        PROPERTY: "Property",
        SEAT: "Seat",
        LIBRARY_RULE: "Library Rule",
        OTHER: "Other"
    };

    return map[category] ?? category ?? "-";
}

function parseBatchTimings(timing) {
    if (!timing) {return [];}

    return timing.split(",").map(range => {
        const parts = range.trim().split(/\s*[–-]\s*/);
        if (parts.length !== 2) {
            return null;
        }
        return {
            start: parts[0].trim(),
            end: parts[1].trim()
        };
    }).filter(Boolean);
}

function timeToMinutes(time) {
    if (!time) {return null;}
    const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) {
        return null;
    }
    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const period = match[3].toUpperCase();
    if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
        return null;
    }
    if (period === "AM") {
        if (hours === 12) {
            hours = 0;
        }
    } else {
        if (hours !== 12) {
            hours += 12;
        }
    }
    return (
        hours * 60 + minutes
    );
}

function isWithinBatchTiming(timing, currentTime = new Date()) {
    const timings = this.parseBatchTimings(timing);
    if (!timings.length) {
        return false;
    }
    const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
    return timings.some(({ start, end }) => {
            const startMinutes = this.timeToMinutes(start);
            const endMinutes = this.timeToMinutes(end);
            if (startMinutes === null || endMinutes === null) {
                return false;
            }
            if (startMinutes <= endMinutes) {
                return (currentMinutes >= startMinutes && currentMinutes <= endMinutes);
            }
            return (currentMinutes >= startMinutes || currentMinutes <= endMinutes);
        }
    );
}

function getBatchTimingIssue(student) {
    let batchAlias = String(student.batchAlias ?? "").trim();

    if (!batchAlias) {
        return null;
    }
    const isWeekend = true//[0, 6].includes(new Date().getDay());

    if (getConfigurations().EXEMPT_WEEKEND && isWeekend) {
        const fullDayBatch = getBatches().find(
            batch => batch.category?.toUpperCase() === "FULL DAY"
        );

        if (fullDayBatch) {
            const fullDayTimings = this.parseBatchTimings(fullDayBatch.batchAlias);

            if (fullDayTimings.length) {
                const start = fullDayTimings.reduce((a, b) =>
                    this.timeToMinutes(a.start) < this.timeToMinutes(b.start) ? a : b
                );

                const end = fullDayTimings.reduce((a, b) =>
                    this.timeToMinutes(a.end) > this.timeToMinutes(b.end) ? a : b
                );

                const fullDayRange = `${start.start} – ${end.end}`;

                const originalTimings = this.parseBatchTimings(batchAlias);

                const additionalTimings = originalTimings.filter(original => {
                    const originalStart = this.timeToMinutes(original.start);
                    const originalEnd = this.timeToMinutes(original.end);

                    const fullStart = this.timeToMinutes(start.start);
                    const fullEnd = this.timeToMinutes(end.end);

                    // Overnight timing must always be retained
                    if (originalStart > originalEnd) {
                        return true;
                    }

                    // Remove timings completely covered by FULL DAY
                    return originalStart < fullStart || originalEnd > fullEnd;
                });

                batchAlias = [
                    `${start.start} – ${end.end}`,
                    ...additionalTimings.map(t => `${t.start} – ${t.end}`)
                ].join(", ");
            }
        }
    }
    return !this.isWithinBatchTiming(batchAlias) ? batchAlias : null;
}

function escape(value) {
    if (value === null || value === undefined) {
        return "";
    }
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function checkIsPastDate(tillDate) {
    if (!tillDate) {
        return false;
    }

    const today = new Date().toISOString().split("T")[0];

    return tillDate < today;
}

function viewRequestData(comment) {
    alert(comment)
}

function renderStatus(status) {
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
}

function getWarningLevelClass(warningLevel) {
    const level = warningLevel?.toUpperCase().trim();

    const classes = {
        "FIRST WARNING": "warning-first",
        "SECOND WARNING": "warning-second",
        "FINAL WARNING": "warning-final",
        "TERMINATE": "warning-terminate"
    };

    return classes[level] || "warning-default";
}

/* =========================================================
   FORMAT TEXT
   ========================================================= */
function formatText(value) {
    if (!value) {return "-";}
    return String(value).replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());
}