function pressKey(letter) {
  let keyCode = letter.charCodeAt(0);

  $(document).trigger(
    jQuery.Event('keydown', { keyCode: keyCode, charCode: keyCode })
  );
  $(document).trigger(
    jQuery.Event('keypress', { keyCode: keyCode, charCode: keyCode })
  );
  $(document).trigger(
    jQuery.Event('keyup', { keyCode: keyCode, charCode: keyCode })
  );
}

function pressEnter() {
  keydown_enter(new Event(2));
}

const sleep = (milliseconds) => {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
};

const seconds = (seconds) => 1000 * seconds;

function typingEffect(string, cps) {
  let rate = 1000 / cps;

  let lines = string.split('\n');

  (async () => {
    for (let line of lines) {
      let i = 0;
      while (i < line.length) {
        pressKey(line[i]);
        i++;
        await sleep(rate);
      }

      pressEnter();

      await sleep(seconds(1.5));
    }
  })();
}

typingEffect(
  "$ sudo apt update\nHit:1 http://us.archive.ubuntu.com/ubuntu jammy InRelease\nGet:2 http://us.archive.ubuntu.com/ubuntu jammy-updates InRelease [114 kB]\nHit:3 https://apt.releases.hashicorp.com jammy InRelease\nHit:4 https://download.docker.com/linux/ubuntu jammy InRelease\nGet:5 http://us.archive.ubuntu.com/ubuntu jammy-backports InRelease [99.8 kB]\nHit:6 https://dl.google.com/linux/chrome/deb stable InRelease\nGet:7 http://security.ubuntu.com/ubuntu jammy-security InRelease [110 kB]\nHit:8 https://packages.microsoft.com/repos/ms-teams stable InRelease\nHit:9 http://dl.winehq.org/wine-builds/ubuntu jammy InRelease\nHit:10 https://dl.winehq.org/wine-builds/ubuntu impish InRelease\nGet:11 https://packages.cloud.google.com/apt cloud-sdk InRelease [6,361 B]\nHit:12 https://ppa.launchpadcontent.net/deadsnakes/ppa/ubuntu jammy InRelease\nErr:11 https://packages.cloud.google.com/apt cloud-sdk InRelease\n  The following signatures couldn't be verified because the public key is not available: NO_PUBKEY B53DC80D13EDEF05\nHit:13 https://ppa.launchpadcontent.net/jackmacwindows/ppa/ubuntu jammy InRelease\nHit:14 https://ftp.postgresql.org/pub/pgadmin/pgadmin4/apt/jammy pgadmin4 InRelease\nHit:15 https://ppa.launchpadcontent.net/obsproject/obs-studio/ubuntu jammy InRelease\nHit:16 https://ppa.launchpadcontent.net/pipewire-debian/pipewire-upstream/ubuntu jammy InRelease\nFetched 331 kB in 1s (244 kB/s)\nReading package lists...\nBuilding dependency tree...\nReading state information...\n1 package can be upgraded. Run 'apt list --upgradable' to see it.\n\nWARNING: apt does not have a stable CLI interface. Use with caution in scripts.\n\nW: http://dl.winehq.org/wine-builds/ubuntu/dists/jammy/InRelease: Key is stored in legacy trusted.gpg keyring (/etc/apt/trusted.gpg), see the DEPRECATION section in apt-key(8) for details.\nW: https://dl.winehq.org/wine-builds/ubuntu/dists/impish/InRelease: Key is stored in legacy trusted.gpg keyring (/etc/apt/trusted.gpg), see the DEPRECATION section in apt-key(8) for details.\nW: An error occurred during the signature verification. The repository is not updated and the previous index files will be used. GPG error: https://packages.cloud.google.com/apt cloud-sdk InRelease: The following signatures couldn't be verified because the public key is not available: NO_PUBKEY B53DC80D13EDEF05\nW: https://ftp.postgresql.org/pub/pgadmin/pgadmin4/apt/jammy/dists/pgadmin4/InRelease: Key is stored in legacy trusted.gpg keyring (/etc/apt/trusted.gpg), see the DEPRECATION section in apt-key(8) for details.\nW: Failed to fetch https://packages.cloud.google.com/apt/dists/cloud-sdk/InRelease  The following signatures couldn't be verified because the public key is not available: NO_PUBKEY B53DC80D13EDEF05\nW: Some index files failed to download. They have been ignored, or old ones used instead.",
  10
);

function connectToWS() {
  let ws = new WebSocket('ws://localhost:8080/ws');
  ws.onopen = function () {
    console.log('connected');
  };
  ws.onmessage = function (event) {
    typingEffect(event.data, 10);
  };
  ws.onclose = function () {
    console.log('disconnected');
  };
}
