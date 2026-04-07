const ctx = document.getElementById("chart");
let chart;

function generateChart() {
  const startDate = new Date(document.querySelector("#start-date").value);
  const endDate = new Date(document.querySelector("#end-date").value);

  const labels = [];
  const data = [];
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    labels.push(currentDate.toLocaleDateString());
    let randomInt = Math.floor(Math.random() * 71);
    data.push(randomInt);
    currentDate.setDate(currentDate.getDate() + 1);
  }

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Rainfall(mm)",
          data: data,
          borderWidth: 1,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 70,
        },
      },
    },
  });
}

document.querySelector("#start-date").addEventListener("change", generateChart);
document.querySelector("#end-date").addEventListener("change", generateChart);
