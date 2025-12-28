

const fileInput = document.getElementById('fileInput');
    const videos = document.getElementById('videos');
    const songs = document.getElementById('songs');
    const fileList = videos + songs

    fileInput.addEventListener('change', (event) => {
      videos.innerHTML = ''; // Clear previous files
      songs.innerHTML = ''; // Clear previous files
      const files = event.target.files;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // const fileDiv = document.createElement('div');
        // fileDiv.className = 'file-item';

        const title = document.createElement('p');
        title.textContent = `${file.name} (${(file.size/1024/1024).toFixed(2)} MB)`;

        // Video player
        if (file.type.startsWith('video/')) {
          const video = document.createElement('video');
          video.controls = true;
          video.src = URL.createObjectURL(file);
          video.appendChild(title)
          videos.appendChild(video);
        }

        // Audio player
        else if (file.type.startsWith('audio/')) {
          const audio = document.createElement('audio');
          audio.controls = true;
          audio.src = URL.createObjectURL(file);
          audio.class = "col"
          songs.appendChild(title)
          songs.appendChild(audio);
        }

        // fileList.appendChild(fileDiv);
      }
    });






