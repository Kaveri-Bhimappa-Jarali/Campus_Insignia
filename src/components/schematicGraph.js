/**
 * Road graph for schematic campus map.
 * CSE ↔ ISE are directly connected (no need to pass through Admin).
 */
const schematicGraph = {
  MainEntrance: ["Spine1"],
  Spine1: ["MainEntrance", "GirlsHostel", "Admin", "Spine2", "PUCampus"],
  GirlsHostel: ["Spine1", "Cafe"],
  Cafe: ["GirlsHostel", "Parking"],
  Parking: ["Cafe", "KaraVali"],
  KaraVali: ["Parking", "BusParking", "Spine2"],
  BusParking: ["KaraVali", "AlumniBlock", "Spine2"],
  AlumniBlock: ["BusParking", "CirclePlaza"],
  CirclePlaza: ["AlumniBlock", "BackGate"],
  BackGate: ["CirclePlaza"],

  Admin: ["Spine1", "Canteen"],
  Canteen: ["Admin", "Spine2"],
  PUCampus: ["Spine1"],

  Spine2: ["Spine1", "KaraVali", "BusParking", "Canteen", "CSEBlock", "Spine3"],
  CSEBlock: ["ISEBlock", "Spine2"],
  ISEBlock: ["CSEBlock", "Spine3"],
  Spine3: ["Spine2", "ISEBlock", "Spine4", "Playground"],
  Spine4: ["Spine3", "BoysHostel"],
  BoysHostel: ["Spine4"],
  Playground: ["Spine3"],
};

export default schematicGraph;
