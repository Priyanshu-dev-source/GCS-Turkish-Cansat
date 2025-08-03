import Image from "next/image";
import Navbar from "@/components/navabar";
import Graphs from "@/components/graphs"
import CansatDetails from "@/components/cansatDetails"
import AlarmConsole from "@/components/alarmConsole"
import VideoFeed from "@/components/videoStream"

export default function Home() {
  return (
    <div className="font-sans bg-gray-800">
      <div className="w-full min-h-screen flex flex-col">
        <Navbar/>
        <div className="h-[200px] w-full bg-black flex items-center justify-evenly flex-row">
          <Graphs xAxisName={"Altitude"} yAxisName={"Temprature"} graphName={"Hello1"}/>
          <Graphs xAxisName={"Altitude"} yAxisName={"Temprature"} graphName={"Hello2"}/>
          <Graphs xAxisName={"Altitude"} yAxisName={"Temprature"} graphName={"Hello3"}/>
          <Graphs xAxisName={"Altitude"} yAxisName={"Temprature"} graphName={"Hello4"}/>
        </div>
        <div className="h-[430px] w-full  flex items-center justify-between flex-row">
          <div className="h-full w-[33%] pt-3">
            <CansatDetails/>
          </div>
          <div className="h-full w-[33%] bg-blue-300">
            <VideoFeed/>
          </div>
          <div className="h-full w-[33%] bg-blue-300">
            <AlarmConsole/>
          </div>
        </div>
      </div>
    </div>
  );
}
