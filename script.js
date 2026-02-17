function showRoadmap(id) {
    let roadmaps = document.querySelectorAll('.roadmap');

    roadmaps.forEach(function(section) {
        section.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}
