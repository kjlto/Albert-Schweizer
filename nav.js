document.addEventListener('DOMContentLoaded', function() {
window.current = 0;
const chapters = Array.from(document.querySelectorAll('.chapter'));
const nextBtn = document.getElementById('global-next-btn');
const prevBtn = document.getElementById('global-prev-btn');

function showChapter(idx, direction) {
    chapters.forEach((ch, i) => {
        if (i === idx) {
            ch.classList.add('active');
        } else {
            ch.classList.remove('active');
        }
    });
    window.current = idx;
    // Kapitelnummer aktualisieren
    const progress = chapters[idx].querySelector('.progress');
    if (progress) progress.textContent = `Kapitel ${idx+1}/9`;

    // Button-Anzeige steuern
    if (idx === 0) {
        prevBtn.style.display = 'none';
        nextBtn.innerHTML = '&#8594;';
    } else if (idx === chapters.length - 1) {
        prevBtn.style.display = '';
        nextBtn.innerHTML = '&#8635;';
    } else {
        prevBtn.style.display = '';
        nextBtn.innerHTML = '&#8594;';
    }
}

nextBtn.onclick = function() {
    if (window.current < chapters.length - 1) {
        showChapter(window.current + 1, 'next');
    } else {
        showChapter(0, 'restart');
    }
};
prevBtn.onclick = function() {
    if (window.current > 0) {
        showChapter(window.current - 1, 'prev');
    }
};
window.goToChapter = function(idx) {
    if (idx >= 0 && idx < chapters.length) {
        showChapter(idx, 'goto');
    }
}
// Initiales Kapitel anzeigen
showChapter(0);
});
// Sidebar Sliding Animation bei Hover auf Hoverzone oder Sidebar
document.addEventListener('DOMContentLoaded', function() {
const hoverzone = document.getElementById('sidebar-hoverzone');
const sidebar = document.getElementById('sidebar');
function openSidebar() {
    sidebar.classList.add('open');
}
function closeSidebar() {
    sidebar.classList.remove('open');
}
hoverzone.addEventListener('mouseenter', openSidebar);
sidebar.addEventListener('mouseenter', openSidebar);
hoverzone.addEventListener('mouseleave', closeSidebar);
sidebar.addEventListener('mouseleave', closeSidebar);
sidebar.classList.remove('open');

});
document.addEventListener('DOMContentLoaded', function() {
const copyrightIcon = document.querySelector('.copyright');
copyrightIcon.addEventListener('click', function() {
    if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        } else if (document.documentElement.mozRequestFullScreen) {
            document.documentElement.mozRequestFullScreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen();
        } else if (document.documentElement.msRequestFullscreen) {
            document.documentElement.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
});
});
document.addEventListener('DOMContentLoaded', function() {
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');
sidebarToggle.addEventListener('click', function() {
    sidebar.classList.toggle('open');
});
});
