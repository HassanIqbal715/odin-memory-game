export async function getData(rawData) {
  try {  
    let data = [];
    let res = await fetch(
      "https://api.jikan.moe/v4/anime/17074/characters"
    );
    let temp = await res.json();
    console.log(temp);
    for (let i = 0; i < rawData.length ; i++) {
      let characterTemp = temp.data.filter((item) => item.character.mal_id == rawData[i].id);
      console.log(characterTemp);
      data.push(characterTemp[0].character.images.webp.image_url);
    }
    return data;
  }
  catch (error) {
    console.error(error);
    return null;
  }
}