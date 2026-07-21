document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('main-video');
    const slider = document.getElementById('video-slider');
    const volSlider = document.getElementById('volume-slider');
    const box = document.getElementById('tilt-box');
    const icon = document.getElementById('play-pause-icon');

    // 1. 動画本体のみにクリックイベントを付与する
    // これにより、動画領域内の「スライダー部分」や「余白」をクリックしても無視されます
    video.addEventListener('click', (e) => {
        if (video.paused) {
            video.muted = false;
            video.play();
            if (icon) icon.classList.add('hidden');
        } else {
            video.pause();
            if (icon) {
                icon.textContent = '▶';
                icon.classList.remove('hidden');
            }
        }
    });

    // 2. コントロールエリア（白い背景）はイベントを遮断するだけにする
    // ここでstopPropagationをすることで、スライダーや背景をクリックしても
    // 背後のvideo要素にクリックイベントが飛ばないようにします
    const controls = document.querySelector('.video-controls');
    if (controls) {
        controls.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // 3. スライダー操作（再生・停止には干渉しない）
    if (slider) {
        slider.addEventListener('input', (e) => {
            e.stopPropagation();
            video.currentTime = (slider.value / 100) * video.duration;
        });
    }

    if (volSlider) {
        volSlider.addEventListener('input', (e) => {
            e.stopPropagation();
            video.volume = volSlider.value / 100;
        });
    }

    // 4. 進行状況の同期
    video.addEventListener('timeupdate', () => {
        if (video.duration && slider) {
            slider.value = (video.currentTime / video.duration) * 100;
        }
    });

    // 5. チルトエフェクト（親のboxで動かす）
    box.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = box.getBoundingClientRect();
        const x = ((e.clientX - left) / width - 0.5) * 5;
        const y = ((e.clientY - top) / height - 0.5) * -5;
        box.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg)`;
    });

    box.addEventListener('mouseleave', () => {
        box.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
    });
});
