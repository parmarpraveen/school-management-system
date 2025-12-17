
const Card = () => {
    return (`
        <div class="card" style=" margin: 1px;">
            <div class="card-header" >
                <h3>Students</h3>
                <i class="fas fa-ellipsis-v"></i>
            </div>
            <div class="card-body">
                <p>No of Students: 100</p>
            </div>
            <div class="card-footer">
                <h3 class="">Card of Student</h3>
            </div>
        </div>
    `);
};

const countChart = () => {
    return (`
        <div class="studentCount">
            <canvas id="studentChart" ></canvas>
        </div>
    `);
}
const attendanceChart = () => {
    return (`
        <div class="attendanceChart">
            <canvas id="attendanceChart"></canvas>
        </div>
    `);
}
const financeChart = () => {
    return (`
        <div class="financeChart">
            <canvas id="financeChartcanvas"></canvas>
        </div>
    `);
}
