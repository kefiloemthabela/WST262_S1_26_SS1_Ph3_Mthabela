const ctx = document.getElementById("chart");
const startDate = document.querySelector(".start-date");
const endDate = document.querySelector(".end-date");

function days() {}

new Chart(ctx, {
  type: "bar",
  data: {
    labels: [
      "2026-03-20",
      "2026-03-21",
      "2026-03-22",
      "2026-03-23",
      "2026-03-24",
      "2026-03-25",
      "2026-03-26",
      "2026-03-27",
      "2026-03-28",
      "2026-03-29",
      "2026-03-30",
      "2026-03-31",
      "2026-04-01",
      "2026-04-02",
    ],
    datasets: [
      {
        label: "Rainfall(mm)",
        data: [12, 19, 3, 5, 2, 1, 4, 17, 7, 2, 12, 6, 7, 24],
        borderWidth: 1,
      },
    ],
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});
