// Projects data (from index.html)
const projectsData = [
    { id: 1, name: '上肢跟踪运动监测与分析方法研究' },
    { id: 2, name: '康复下肢外骨骼的智能控制' },
    { id: 3, name: '智能穿戴设备研发相关服务' },
    { id: 4, name: '串联型履杆康焊机器人入系统动力学建模与稳定性控制' },
    { id: 5, name: '基于非线性体优控制的六足机器人高机动灵巧行走' },
    { id: 6, name: '基于深度强化学习的四足机器人自适应运动控制' },
    { id: 7, name: '医疗辅助机器人关键技术研究' },
    { id: 8, name: '柔性机械臂的精确控制与路径规划' },
    { id: 9, name: '多模态感知融合的智能机器人系统' },
    { id: 10, name: '仿生机器人运动机理与控制方法研究' },
    { id: 11, name: '面向复杂环境的移动机器人导航技术' },
    { id: 12, name: '人机协作机器人安全交互技术研究' },
    { id: 13, name: '微纳操作机器人系统设计与控制' },
    { id: 14, name: '基于视觉的机器人目标识别与跟踪' },
    { id: 15, name: '智能康复训练机器人系统开发' },
    { id: 16, name: '水下机器人运动控制与路径规划' },
    { id: 17, name: '空间机器人在轨服务关键技术' },
    { id: 18, name: '农业采摘机器人智能控制系统' },
    { id: 19, name: '工业机器人高精度定位技术研究' },
    { id: 20, name: '智能物流机器人调度优化算法' },
];

// Pagination settings
const itemsPerPage = 5;
let currentPage = 1;
let totalPages = Math.ceil(projectsData.length / itemsPerPage);

// Calculate global index for numbering
function getGlobalIndex(pageIndex, page) {
    return (page - 1) * itemsPerPage + pageIndex + 1;
}

// Render projects list
function renderProjectsList(page) {
    const projectsList = document.getElementById('projectsList');
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = projectsData.slice(startIndex, endIndex);

    if (pageData.length === 0) {
        projectsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <p data-zh="暂无科研项目信息" data-en="No projects available">暂无科研项目信息</p>
            </div>
        `;
        return;
    }

    projectsList.innerHTML = pageData.map((item, index) => `
        <div class="project-card" onclick="viewProjectDetail(${item.id})">
            <div class="project-number">
                ${getGlobalIndex(index, page)}
            </div>
            <div class="project-info">
                <div class="project-name">${item.name}</div>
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
    renderProjectsList(currentPage);
    renderPagination();
    
    // Scroll to top of content
    document.querySelector('.projects-content').scrollIntoView({ behavior: 'smooth' });
}

// View project detail
function viewProjectDetail(id) {
    const item = projectsData.find(project => project.id === id);
    if (item) {
        alert(`查看项目详情：${item.name}`);
        // In real application, navigate to detail page
        // window.location.href = `project-detail.html?id=${id}`;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProjectsList(currentPage);
    renderPagination();
});