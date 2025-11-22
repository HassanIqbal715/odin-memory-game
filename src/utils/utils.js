export async function getData(rawData) {
  try {  
    let data = [];
    for (let i = 0; i < rawData.length ; i++) {
      let res = await fetch(
        `https://api.jikan.moe/v4/characters/${rawData[i].id}/full`
      );
      let temp = await res.json();
      data.push(temp.data.images.webp.image_url);
    }
    return data;
  }
  catch (error) {
    console.error(error);
    return null;
  }
}