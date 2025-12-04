const API_URL = 'https://6931523d11a8738467ce35bf.mockapi.io/KnCo/Data/';

let allData = [];
let filteredData = [];
let sortOrder = { column: null, ascending: true };

// Load data on page load
document.addEventListener('DOMContentLoaded', function() {
    loadData();
});

// Load data from API
async function loadData() {
    try {
        const response = await fetch(API_URL);  //fetching data from API
        allData = await response.json();  //parsing JSON data
        filteredData = allData.slice();  //initializing filteredData with all data
        
        populateFilterOptions();
        updateDisplay();
        setupEventListeners();
    } catch (error) {
        console.error('Error loading data:', error);
        document.getElementById('dataTableBody').innerHTML = '<tr><td colspan="6" class="text-center text-danger">Error loading data</td></tr>';
    }
}

// Populate filter dropdown options
function populateFilterOptions() {
    const allTeams = allData.map(item => item.team); //fetching all teams
    const uniqueTeams = new Set(allTeams); // getting unique taems using Set
    const teams = Array.from(uniqueTeams); // converting Set back to Array having unique teams

    const allProviders = allData.map(item => item.cloud_provider); //fetching all cloud_provider
    const uniqueProviders = new Set(allProviders); // getting cloud_provider taems using Set
    const providers = Array.from(uniqueProviders); // converting Set back to Array having unique cloud_provider

    const allEnvs = allData.map(item => item.env); //fetching all envs
    const uniqueEnvs = new Set(allEnvs); // getting unique envs using Set
    const envs = Array.from(uniqueEnvs); // converting Set back to Array having unique envs

    const allMonths = allData.map(item => item.date.substring(0, 7)); //fetching all months in YYYY-MM format
    const uniqueMonths = new Set(allMonths);    // getting unique months using Set
    const months = Array.from(uniqueMonths); // converting Set back to Array having unique months

    populateSelect('cloudFilter', providers);
    populateSelect('teamFilter', teams);
    populateSelect('envFilter', envs);
    populateSelect('monthFilter', months);
}

function populateSelect(selectId, options) {
    const select = document.getElementById(selectId);  // Getting select element by ID and creating options
    options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option;
        optionElement.textContent = option;
        select.appendChild(optionElement);
    });  // Appending option to select element
}

// Setting up event listeners for filters
function setupEventListeners() {
    ['cloudFilter', 'teamFilter', 'envFilter', 'monthFilter'].forEach(filterId => {
        document.getElementById(filterId).addEventListener('change', applyFilters);
    });
}

// Apply filters to data
function applyFilters() {
    //getting filter values from dropdowns
    const cloudFilter = document.getElementById('cloudFilter').value;
    const teamFilter = document.getElementById('teamFilter').value;
    const envFilter = document.getElementById('envFilter').value;
    const monthFilter = document.getElementById('monthFilter').value;

    filteredData = allData.filter(item => {
        return (cloudFilter === 'All' || item.cloud_provider === cloudFilter) &&
               (teamFilter === 'All' || item.team === teamFilter) &&
               (envFilter === 'All' || item.env === envFilter) &&
               (monthFilter === 'All' || item.date.substring(0, 7) === monthFilter); //takes first 7 characters of date to match YYYY-MM
    });

    updateDisplay();
}

// Update both summary and table display
function updateDisplay() {
    updateSummary();
    updateTable();
}

// Update summary section
function updateSummary() {
    const summaryContent = document.getElementById('summaryContent');
    
    if (filteredData.length === 0) {
        summaryContent.innerHTML = '<div class="no-data">No data found for this filter.</div>';
        return;
    }

    const totalSpend = filteredData.reduce((sum, item) => sum + item.cost_usd, 0);

    let summaryHtml = `<div class="summary-item"><strong>Total Spend:</strong> $${totalSpend.toFixed(2)}</div>`;
    
    const spendByProvider = {};
    filteredData.forEach(item => {
        spendByProvider[item.cloud_provider] = (spendByProvider[item.cloud_provider] || 0) + item.cost_usd; //aws_sum = aws + item.cost_usd OR gcp_sum = gcp + item.cost_usd
    });     // Result: spendByProvider = {AWS: total_aws_cost, GCP: total_gcp_cost,...}
    
    Object.entries(spendByProvider).forEach(([provider, amount]) => {
        summaryHtml += `<div class="summary-item"><strong>${provider}:</strong> $${amount.toFixed(2)}</div>`;
    });

    summaryContent.innerHTML = summaryHtml;
}

// Update data table
function updateTable() {
    const tableBody = document.getElementById('dataTableBody');
    
    if (filteredData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="no-data">No data found for this filter.</td></tr>';
        return;
    }

    const rows = filteredData.map(item => `
        <tr>
            <td>${item.date}</td>
            <td>${item.cloud_provider}</td>
            <td>${item.service}</td>
            <td>${item.team}</td>
            <td>${item.env}</td>
            <td>$${item.cost_usd.toFixed(2)}</td>
        </tr>
    `).join('');

    tableBody.innerHTML = rows;
}

// Sort table by column date or cost_usd
function sortTable(column) {
    if (sortOrder.column === column) {
        sortOrder.ascending = !sortOrder.ascending;
    } else {
        sortOrder.column = column;
        sortOrder.ascending = true;
    }

    filteredData.sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];
        
        if (column === 'cost_usd') {
            aVal = parseFloat(aVal);
            bVal = parseFloat(bVal);
        }
        
        if (aVal < bVal) return sortOrder.ascending ? -1 : 1;
        if (aVal > bVal) return sortOrder.ascending ? 1 : -1;
        return 0;
    });

    updateSortButtons(column);
    updateTable();
}

function updateSortButtons(activeColumn) {
    document.getElementById('sort-date').textContent = '↕';
    document.getElementById('sort-cost_usd').textContent = '↕';
    
    const activeButton = document.getElementById('sort-' + activeColumn);
    activeButton.textContent = sortOrder.ascending ? '↑' : '↓';
}

function resetFilters() {
    document.getElementById('cloudFilter').value = 'All';
    document.getElementById('teamFilter').value = 'All';
    document.getElementById('envFilter').value = 'All';
    document.getElementById('monthFilter').value = 'All';
    applyFilters();
}