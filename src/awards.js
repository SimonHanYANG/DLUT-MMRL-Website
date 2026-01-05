// Awards data
const awardsData = [
    { id: 1, name: '2024年度国家科技进步二等奖 - 智能机器人控制系统关键技术研究' },
    { id: 2, name: '2024年辽宁省科技进步一等奖 - 医疗康复机器人创新技术' },
    { id: 3, name: '2023年中国机器人大赛一等奖 - 多足机器人竞赛项目' },
    { id: 4, name: '2023年度教育部科技进步一等奖 - 仿生机器人运动控制理论与方法' },
    { id: 5, name: '2023年辽宁省优秀博士学位论文 - 深度强化学习在机器人控制中的应用' },
    { id: 6, name: '2022年度国家自然科学基金优秀结题项目 - 柔性机器人动力学建模与控制' },
    { id: 7, name: '2022年IEEE机器人与自动化国际会议最佳论文奖' },
    { id: 8, name: '2022年辽宁省青年科技奖 - 王教授团队' },
    { id: 9, name: '2021年度国家级教学成果二等奖 - 机器人工程专业建设与实践' },
    { id: 10, name: '2021年中国自动化学会科技进步一等奖 - 智能控制系统创新研究' },
    { id: 11, name: '2021年全国大学生机器人大赛特等奖指导教师奖' },
    { id: 12, name: '2020年度辽宁省科技创新团队 - 智能机器人研究团队' },
    { id: 13, name: '2020年中国发明专利优秀奖 - 一种新型柔性机械臂设计' },
    { id: 14, name: '2020年ACM/IEEE人机交互国际会议最佳展示奖' },
    { id: 15, name: '2019年度教育部自然科学一等奖 - 多机器人协同控制理论研究' },
    { id: 16, name: '2019年辽宁省优秀硕士学位论文 - 机器人视觉导航算法研究' },
    { id: 17, name: '2019年中国智能制造挑战赛金奖' },
    { id: 18, name: '2018年度国家科技进步二等奖 - 工业机器人精密定位技术' },
    { id: 19, name: '2018年IEEE国际机器人与仿生学会议最佳学生论文奖' },
    { id: 20, name: '2018年辽宁省技术发明一等奖 - 水下机器人智能控制系统' },
    { id: 21, name: '2017年度中国自动化学会优秀博士学位论文提名奖' },
    { id: 22, name: '2017年RoboCup机器人世界杯中国赛冠军' },
    { id: 23, name: '2017年辽宁省自然科学学术成果一等奖' },
    { id: 24, name: '2016年度国家杰出青年科学基金获得者 - 李教授' },
    { id: 25, name: '2016年中国机器人产业联盟科技进步一等奖' },
    { id: 26, name: '2016年辽宁省优秀教师荣誉称号 - 张教授' },
    { id: 27, name: '2015年度教育部长江学者特聘教授 - 王教授' },
    { id: 28, name: '2015年亚洲机器人锦标赛创新设计奖' },
    { id: 29, name: '2015年辽宁省科技创新先进个人 - 陈副教授' },
    { id: 30, name: '2014年度国家自然科学二等奖 - 机器人运动学理论创新研究' },
];

// Pagination settings
const itemsPerPage = 5;
let currentPage = 1;
let totalPages = Math.ceil(awardsData.length / itemsPerPage);

// Calculate global index for numbering
function getGlobalIndex(pageIndex, page) {
    return (page - 1) * itemsPerPage + pageIndex + 1;
}

// Render awards list
function renderAwardsList(page) {
    const awardsList = document.getElementById('awardsList');
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = awardsData.slice(startIndex, endIndex);

    if (pageData.length === 0) {
        awardsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-trophy"></i>
                <p data-zh="暂无获奖信息" data-en="No awards available">暂无获奖信息</p>
            </div>
        `;
        return;
    }

    awardsList.innerHTML = pageData.map((item, index) => `
        <div class="award-card" onclick="viewAwardDetail(${item.id})">
            <div class="award-number">
                ${getGlobalIndex(index, page)}
            </div>
            <div class="award-info">
                <div class="award-name">${item.name}</div>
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
    renderAwardsList(currentPage);
    renderPagination();
    
    // Scroll to top of content
    document.querySelector('.awards-content').scrollIntoView({ behavior: 'smooth' });
}

// View award detail
function viewAwardDetail(id) {
    const item = awardsData.find(award => award.id === id);
    if (item) {
        alert(`查看获奖详情：${item.name}`);
        // In real application, navigate to detail page
        // window.location.href = `award-detail.html?id=${id}`;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderAwardsList(currentPage);
    renderPagination();
});