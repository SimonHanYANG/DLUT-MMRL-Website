// Cooperation data
const cooperationData = [
    { id: 1, name: '四足机器人', image: 'ref/quadruped-robot.jpg' },
    { id: 2, name: '爬楼梯', image: 'ref/stair-climbing.jpg' },
    { id: 3, name: '轮腿自平衡车', image: 'ref/wheel-leg-balance.jpg' },
    { id: 4, name: '下肢外骨骼机器人', image: 'ref/exoskeleton.jpg' },
    { id: 5, name: '轮式复合机器人', image: 'ref/wheel-composite.jpg' },
    { id: 6, name: '双足人形机器人', image: 'ref/biped-humanoid.jpg' },
    { id: 7, name: '仿生蛇形机器人', image: 'ref/snake-robot.jpg' },
    { id: 8, name: '水下机器人', image: 'ref/underwater-robot.jpg' },
    { id: 9, name: '工业协作机器人', image: 'ref/collaborative-robot.jpg' },
    { id: 10, name: '移动抓取机器人', image: 'ref/mobile-manipulation.jpg' },
    { id: 11, name: '服务机器人', image: 'ref/service-robot.jpg' },
    { id: 12, name: '空中飞行器', image: 'ref/aerial-vehicle.jpg' },
    { id: 13, name: '医疗康复机器人', image: 'ref/medical-rehab.jpg' },
    { id: 14, name: '农业采摘机器人', image: 'ref/agriculture-robot.jpg' },
    { id: 15, name: '教育机器人', image: 'ref/educational-robot.jpg' },
    { id: 16, name: '救援机器人', image: 'ref/rescue-robot.jpg' },
    { id: 17, name: '六足机器人', image: 'ref/hexapod-robot.jpg' },
    { id: 18, name: '柔性机械臂', image: 'ref/flexible-arm.jpg' },
    { id: 19, name: '智能巡检机器人', image: 'ref/inspection-robot.jpg' },
    { id: 20, name: '自主导航平台', image: 'ref/navigation-platform.jpg' },
];

// Pagination settings
const itemsPerPage = 8; // 每页显示8个项目（2行 x 4列）
let currentPage = 1;
let totalPages = Math.ceil(cooperationData.length / itemsPerPage);

// Render cooperation grid
function renderCooperationGrid(page) {
    const cooperationGrid = document.getElementById('cooperationGrid');
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = cooperationData.slice(startIndex, endIndex);

    if (pageData.length === 0) {
        cooperationGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-handshake"></i>
                <p data-zh="暂无合作项目" data-en="No cooperation projects available">暂无合作项目</p>
            </div>
        `;
        return;
    }

    cooperationGrid.innerHTML = pageData.map(item => `
        <div class="cooperation-card" onclick="viewCooperationDetail(${item.id})">
            <div class="cooperation-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='ref/iris.jpg'">
            </div>
            <div class="cooperation-info">
                <h3 class="cooperation-name">${item.name}</h3>
            </div>
        </div>
    `).join('');
}

// Render pagination
function renderPagination() {
    const pagination = document.getElementById('pagination');
    const currentPageDisplay = document.getElementById('currentPageDisplay');
    const totalPagesDisplay = document.getElementById('totalPagesDisplay');
    const totalPagesInfo = document.getElementById('totalPages');

    // Update page info
    currentPageDisplay.textContent = currentPage;
    totalPagesDisplay.textContent = totalPages;
    totalPagesInfo.textContent = cooperationData.length;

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

    // Page numbers - show limited range
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Show first page if not in range
    if (startPage > 1) {
        paginationHTML += `
            <li class="page-item">
                <a class="page-link" href="#" onclick="goToPage(1); return false;">1</a>
            </li>
        `;
        if (startPage > 2) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
    }

    // Page numbers in range
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <li class="page-item ${i === currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    // Show last page if not in range
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
        paginationHTML += `
            <li class="page-item">
                <a class="page-link" href="#" onclick="goToPage(${totalPages}); return false;">${totalPages}</a>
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

    pagination.innerHTML = paginationHTML;
}

// Go to specific page
function goToPage(page) {
    if (page < 1 || page > totalPages || page === currentPage) {
        return;
    }
    
    currentPage = page;
    renderCooperationGrid(currentPage);
    renderPagination();
    
    // Scroll to top of content
    document.querySelector('.cooperation-content').scrollIntoView({ behavior: 'smooth' });
}

// View cooperation detail
function viewCooperationDetail(id) {
    const item = cooperationData.find(coop => coop.id === id);
    if (item) {
        alert(`查看合作项目详情：${item.name}`);
        // In real application, navigate to detail page
        // window.location.href = `cooperation-detail.html?id=${id}`;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderCooperationGrid(currentPage);
    renderPagination();
});