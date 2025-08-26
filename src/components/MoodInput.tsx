import { Input } from "./ui/input";
import { Button } from "./ui/button";

type Props = {
    mood:string,
    setMood: (val:string) => void,
    onGenerate: () => void,
    disabled: boolean
}


const MoodInput = ({mood, setMood, onGenerate, disabled}: Props) => {
  return (
    <div className="space-y-4">
      <Input 
        className="bg-white rounded-lg shadow-2xl"
        placeholder="How are you feeling today? (happy, sad, angry, hungry...)"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        disabled={disabled}
      />

      <Button className="w-full bg-blue-950"
        onClick={onGenerate}
        disabled={disabled}
      >
        Generate Note
      </Button>
    </div>
  )
}

export default MoodInput
