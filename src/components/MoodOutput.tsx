import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

type Props = {
    subject:string,
    footer:string,
    onReset:() => void
}

const MoodOutput = ({subject,footer,onReset}:Props) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-bold text-lg">Subject:</label>
        <Input value={subject} className="bg-white mt-2 font-medium" readOnly />
      </div>
      <div>
        <label className="block font-bold text-lg">Footer Signature:</label>
        <Textarea value={footer} className="bg-white mt-2 font-medium" readOnly />
      </div>

      <Button variant="destructive" className="w-full" onClick={onReset}>
        Reset
      </Button>
    </div>
  )
}

export default MoodOutput
