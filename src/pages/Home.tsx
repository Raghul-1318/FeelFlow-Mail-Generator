import MoodInput from "@/components/MoodInput"
import MoodOutput from "@/components/MoodOutput";
import { useState } from "react"

const Home = () => {
   
  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("");
  const [footer, setFooter] = useState("");
  const [generated, setGenerated] = useState(false)

  const handleGenerate = () => {
    const lowerMood = mood.toLowerCase();
    
    if(lowerMood.includes("happy")){
      setSubject("Good to hear from you...");
      setFooter("Keep smiling and stay awesome!!");
    }else if(lowerMood.includes("sad")){
      setSubject("Just another tough day...");
      setFooter("Sending virtual hugs... everything gonna be okay!");
    }else if(lowerMood.includes("angry")){
      setSubject("Need to cool off...");
      setFooter("Take a deep breath... and calm down!!!");
    }else if(lowerMood.includes("hungry")){
      setSubject("ohhh...take a break");
      setFooter("Put everything on hold...Eat whatever you want...");
    }else {
      setSubject("Mood Update");
      setFooter("Catch you later");
    }
    setGenerated(true);
  }

  const handleReset = () => {
    setMood("");
    setSubject("");
    setFooter("");
    setGenerated(false);
  }


  return (
    <div className="max-w-xl mx-auto mt-20 p-6 bg-blue-300 rounded-lg shadow-sm space-y-6">
      <h2 className="text-2xl font-bold text-black">FeelFlow Mail Generator</h2>

      {!generated ? (
        <MoodInput mood={mood} setMood={setMood}
        onGenerate={handleGenerate}
        disabled={generated}
      />
      ) : (
        <MoodOutput subject={subject} footer={footer} onReset={handleReset}/>

      )}

    </div>
  )
}

export default Home
