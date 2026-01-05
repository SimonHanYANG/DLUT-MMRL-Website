// Equipment data
const equipmentData = [
    { id: 1, name: '激光测距仪', date: '2024-11-17', icon: 'fa-ruler-combined' },
    { id: 2, name: '高速摄像机', date: '2024-11-15', icon: 'fa-video' },
    { id: 3, name: '力传感器系统', date: '2024-11-10', icon: 'fa-gauge-high' },
    { id: 4, name: '运动捕捉系统', date: '2024-11-05', icon: 'fa-camera' },
    { id: 5, name: '3D打印机', date: '2024-10-28', icon: 'fa-cube' },
    { id: 6, name: '示波器', date: '2024-10-20', icon: 'fa-wave-square' },
    { id: 7, name: '信号发生器', date: '2024-10-15', icon: 'fa-signal' },
    { id: 8, name: '精密天平', date: '2024-10-10', icon: 'fa-balance-scale' },
    { id: 9, name: '超声波清洗机', date: '2024-10-05', icon: 'fa-shower' },
    { id: 10, name: '恒温培养箱', date: '2024-09-28', icon: 'fa-temperature-half' },
    { id: 11, name: '离心机', date: '2024-09-20', icon: 'fa-arrows-rotate' },
    { id: 12, name: '显微镜', date: '2024-09-15', icon: 'fa-microscope' },
    { id: 13, name: '光谱仪', date: '2024-09-10', icon: 'fa-rainbow' },
    { id: 14, name: '真空泵', date: '2024-09-05', icon: 'fa-wind' },
    { id: 15, name: '压力测试仪', date: '2024-08-28', icon: 'fa-gauge' },
];

// Pagination settings
const itemsPerPage = 5;
let currentPage = 1;
let totalPages = Math.ceil(equipmentData.length / itemsPerPage);

// Render equipment list
function renderEquipmentList(page) {
    const equipmentList = document.getElementById('equipmentList');
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = equipmentData.slice(startIndex, endIndex);

    if (pageData.length === 0) {
        equipmentList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-box-open"></i>
                <p data-zh="暂无仪器设备信息" data-en="No equipment available">暂无仪器设备信息</p>
            </div>
        `;
        return;
    }

    equipmentList.innerHTML = pageData.map(item => `
        <div class="equipment-card" onclick="viewEquipmentDetail(${item.id})">
            <div class="equipment-icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="equipment-info">
                <div class="equipment-name">${item.name}</div>
                <div class="equipment-date">
                    <i class="far fa-calendar-alt"></i>
                    <span>${item.date}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render pagination
function renderPagination() {
    const pagination = document.getElementById('pagination');
    let paginationHTML = '';

    // First page button
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(1); return false;" data-zh="首页" data-en="First">首页</a>
        </li>
    `;

    // Previous button
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${currentPage - 1}); return false;" data-zh="上一页" data-en="Previous">上一页</a>
        </li>
    `;

    // Page numbers
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <li class="page-item ${i === currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    // Next button
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${currentPage + 1}); return false;" data-zh="下一页" data-en="Next">下一页</a>
        </li>
    `;

    // Last page button
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${totalPages}); return false;" data-zh="尾页" data-en="Last">尾页</a>
        </li>
    `;

    // Page info
    paginationHTML += `
        <li class="page-item disabled">
            <span class="page-link">共 ${currentPage} / ${totalPages} 页</span>
        </li>
    `;

    pagination.innerHTML = paginationHTML;
}

// Go to specific page
function goToPage(page) {
    if (page < 1 || page > totalPages || page === currentPage) {
        return;
    }
    
    currentPage = page;
    renderEquipmentList(currentPage);
    renderPagination();
    
    // Scroll to top of content
    document.querySelector('.equipment-content').scrollIntoView({ behavior: 'smooth' });
}

// View equipment detail
function viewEquipmentDetail(id) {
    const item = equipmentData.find(eq => eq.id === id);
    if (item) {
        alert(`查看设备详情：${item.name}\n日期：${item.date}`);
        // In real application, navigate to detail page
        // window.location.href = `equipment-detail.html?id=${id}`;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderEquipmentList(currentPage);
    renderPagination();
});