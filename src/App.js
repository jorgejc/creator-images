import { useState } from 'react';
import Divider from './components/Divider';
import Footer from './components/Footer';
import Header from './components/Header' 
import Images from './components/Images';
import Parameters from './components/Parameters';
import Spinner from './components/Spinner';
import { createImage } from './service/ApiService';
function App() {
  const year = new Date().getFullYear();
  const title = 'Police Sketches'
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  const [error, setError] = useState(false);

  const [parameters, setParameters] = useState({
    genre: 'Male',
    race: 'European descent appearance',
    skin: 'Fair',
    faceShape: 'Oval',
    noseShape: 'Straight',
    eyesColor: 'Brown',
    eyesShape: 'Almond',
    eyesSize: 'Medium',
    eyebrowsColor: 'Dark brown',
    eyebrowsShape: 'Soft arch',
    eyebrowsSize: 'Medium',
    eyebrowsNatural: 'Yes',
    eyebrowsJoined: 'No',
    earsColor: 'Fair',
    earsShape: 'Round',
    earsSize: 'Medium',
    mouthColor: 'Brown',
    mouthShape: 'Cupid bow',
    lipThickness: 'Medium',
    hairColor: 'Brown',
    hairShape: 'Wavy',
    hairLength: 'Short',
    facialHair: 'None (clean-shaven)',
    distinctiveMarks: 'No visible marks',
    accessories: 'None',
    customPrompt: '',
    n: 1,
    size: '1024x1024'
  })

  const buildPrompt = (data) => {
    const baseDescription = [
      `Create a detailed police sketch of a ${data.genre} person`,
      `race: ${data.race}`,
      `skin tone: ${data.skin}`,
      `face shape: ${data.faceShape}`,
      `nose shape: ${data.noseShape}`,
      `eyes: ${data.eyesSize}, ${data.eyesShape}, ${data.eyesColor}`,
      `eyebrows: ${data.eyebrowsSize}, ${data.eyebrowsShape}, ${data.eyebrowsColor}, natural: ${data.eyebrowsNatural}, joined: ${data.eyebrowsJoined}`,
      `ears: ${data.earsSize}, ${data.earsShape}, ${data.earsColor}`,
      `mouth: ${data.lipThickness} lips, ${data.mouthShape}, color: ${data.mouthColor}`,
      `hair: ${data.hairLength}, ${data.hairShape}, ${data.hairColor}`,
      `facial hair: ${data.facialHair}`,
      `distinctive marks: ${data.distinctiveMarks}`,
      `accessories: ${data.accessories}`
    ];

    if (data.customPrompt.trim()) {
      baseDescription.push(`Additional details: ${data.customPrompt.trim()}`);
    }

    return `${baseDescription.join(', ')}.`;
  };

  const postCreateImage = async () => {
    setLoading(true);
    try{
      const payload = {
        prompt: buildPrompt(parameters),
        n: parameters.n,
        size: parameters.size
      };
      const resp = await createImage(payload);
      const { data } = resp.data;
      setImages(data)
      setLoading(false);
      setError(false)
    }catch(e){
      console.log(e)
      setError(true)
      setLoading(false);
    }
  }

  const handleChange = (e) => {
    let value;
    if(e.target.name === 'n'){
      value = Number(e.target.value)
    }else{
      value = e.target.value
    }
    setParameters((previous) => ({
      ...previous,
      [e.target.name]: value
    }))
  }

  return (
    <>
      <Header title={title}/>
      <div className="container">
        <Parameters 
          parameters={parameters}
          postCreateImage={postCreateImage}
          handleChange={handleChange}
          loading={loading}
        />
        <Spinner 
          loading={loading}
        />
        <Divider />
        <Images 
          error={error}
          images={images}
        />
      </div>
      <Footer 
          year={year}
      />
    </>
  );
}

export default App;
