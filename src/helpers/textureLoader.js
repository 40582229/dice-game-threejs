import * as THREE from "three";

// One manager for every texture, so the loading screen can wait for all of them
export const loadingManager = new THREE.LoadingManager();

loadingManager.onProgress = (_url, loaded, total) => {
  const label = document.querySelector(".loading-progress");
  if (label) label.textContent = Math.round((loaded / total) * 100) + "%";
};

loadingManager.onLoad = () => {
  document.querySelector(".loading-screen")?.classList.add("loaded");
};

export const loader = new THREE.TextureLoader(loadingManager);
