"use client";

import React, { useState } from "react";

const CansatDetails = () => {
  const [pressureSp, setPressureSp] = useState("98765");
  const [pressureC, setPressureC] = useState("98765");
  const [descentRateSp, setDescentRateSp] = useState("7.2");
  const [altitudeSp, setAltitudeSp] = useState("321.5");
  const [altitudeC, setAltitudeC] = useState("561.5");
  const [altitude, setAltitude] = useState("6.7");
  const [pitch, setPitch] = useState("14.2");
  const [roll, setRoll] = useState("6.4");
  const [yaw, setYaw] = useState("91.0");
  const [gpsLong, setGpsLong] = useState("80.32434");
  const [gpsLat, setGpsLat] = useState("21.453532");
  const [gpsAlt, setGpsAlt] = useState("912.0");

  return (
    <div className="h-full w-full flex items-center justify-evenly flex-col">
      <div className="h-[28%] w-full  flex items-center justify-center text-white flex-col">
        Atmospheric and Kinematics Variables
        <div className="w-full h-[90%] flex items-center justify-evenly flex-row">
          <div className="h-[88%] gap-[1px] flex items-center justify-center flex-col w-[47%] rounded-lg bg-black text-white border-amber-400 border">
            <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
              <p>Pressure SP:</p>
              <p>{pressureSp} Pa</p>
            </div>
            <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
              <p>Descent Rate SP:</p>
              <p>{descentRateSp} m/s</p>
            </div>
            <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
              <p>Altitude SP:</p>
              <p>{altitudeSp} m</p>
            </div>
          </div>
          <div className="h-[88%] gap-[1px] flex items-center justify-center flex-col w-[47%] rounded-lg bg-black text-white border-amber-400 border">
            <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
              <p>Pressure C:</p>
              <p>{pressureC} Pa</p>
            </div>
            <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
              <p>Altitude C:</p>
              <p>{altitudeC} m/s</p>
            </div>
            <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
              <p>Altitude:</p>
              <p>{altitude} m</p>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[70%] w-full flex items-center justify-center text-white flex-col">
        Orientational and Positional Telemetry
        <div className="h-[90%] w-[95%] pt-2 flex items-center justify-center flex-col">
          <div className="h-[50%] w-full  flex items-center justify-evenly flex-row">
            <div className="h-full w-[50%] bg-black"></div>
            <div className="h-[88%] gap-[1px] flex items-center justify-center flex-col w-[47%] rounded-lg bg-black text-white border-amber-400 border">

              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>Pressure SP:</p>
                <p>{pressureSp} Pa</p>
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>Descent Rate SP:</p>
                <p>{descentRateSp} m/s</p>
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>Altitude SP:</p>
                <p>{altitudeSp} m</p>
              </div>
            </div>
          </div>
          <div className="h-[50%] w-full flex items-center justify-evenly flex-row">
          <div className="h-[88%] gap-[1px] flex items-center justify-center flex-col w-[47%] rounded-lg bg-black text-white border-amber-400 border">
              <div className="h-fit w-full text-[18px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>Axis Altitude</p>
                {/* <p>{pressureSp} Pa</p> */}
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>PITCH:</p>
                <p>{pitch}&deg;</p>
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>ROLL:</p>
                <p>{roll}&deg;</p>
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>YAW:</p>
                <p>{yaw}&deg;</p>
              </div>
            </div>
            <div className="h-[88%] gap-[1px] flex items-center justify-center flex-col w-[47%] rounded-lg bg-black text-white border-amber-400 border">
            <div className="h-fit w-full text-[18px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>GNSS Data</p>
                {/* <p>{pressureSp} Pa</p> */}
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>GPS Lat:</p>
                <p>{gpsLat}</p>
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>GPS Long:</p>
                <p>{gpsLong}</p>
              </div>
              <div className="h-fit w-full text-[15px] flex items-center justify-between pl-4 pr-4 flex-row">
                <p>GPS Alt:</p>
                <p>{gpsAlt} m</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CansatDetails;
