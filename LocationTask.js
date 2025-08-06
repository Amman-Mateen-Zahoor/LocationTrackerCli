// LocationTask.js

const backgroundTask = async (data) => {
  const { lat, lon } = data;
  console.log('📍 Background location received:', lat, lon);

  // Optional: Send to server or save locally
};

export default backgroundTask;
