/* Extra practice questions for topics whose labs hold fewer than ten.
   One question on each line: level | question | right answer | three wrong answers | why. */
(function (root) {
  const TEXT = {
'Physics-1.1.1.CS1': `
1|Which device changes electrical energy mainly into light?|LED lamp|Electric iron|Loudspeaker|Generator|An LED gives out light and very little heat.
1|Which branch of physics explains how a refrigerator cools food?|Thermal physics|Optics|Nuclear physics|Acoustics|Thermal physics is about heat and temperature.
1|What does a physicist do first after making a hypothesis?|Tests it with an experiment|Publishes it as a law|Changes the question|Ignores other evidence|A hypothesis is only useful if it can be tested.
2|A mobile phone sends messages using which waves?|Radio waves|Sound waves|Water waves|Gamma rays|Radio waves travel between the phone and the mast.
2|Which medical tool uses sound waves to make pictures?|Ultrasound scanner|X-ray machine|Clinical thermometer|Microscope|Sound above human hearing reflects from tissues inside the body.
2|Why do car tyres have treads?|To increase grip on wet roads|To make the car lighter|To reduce air resistance|To save petrol|Water escapes through the grooves, so rubber touches the road.
2|A solar panel on a roof changes light energy into which form?|Electrical energy|Sound energy|Chemical energy only|Nuclear energy|Solar cells give an electric current when light falls on them.
3|Which career uses physics most directly to plan safe doses of radiation for cancer patients?|Medical physicist|Accountant|Tailor|Historian|Medical physicists measure and plan radiation treatment.
3|Why is a cooking pot made of metal but its handle of plastic or wood?|Metal conducts heat well and the handle does not|Metal is lighter than plastic|Plastic conducts heat well|Wood melts easily|The food heats fast while the hand stays cool.
4|A student says that a law of physics can never change. What is the best reply?|It can be revised if new, reliable evidence disagrees with it|It can be changed by a vote|It is only an opinion|It is true only in Ghana|Scientific ideas are always open to testing.`,
'Physics-1.1.1.CS2': `
1|Which of these is a base (fundamental) quantity?|Mass|Force|Speed|Volume|Mass is measured in kilograms, one of the seven SI base units.
2|What is 0.00045 m in standard form?|4.5 × 10⁻⁴ m|4.5 × 10⁻³ m|45 × 10⁻⁴ m|4.5 × 10⁴ m|The point moves four places to the right.
2|A balance reads 0.3 g with nothing on it. What kind of error is this?|Zero (systematic) error|Random error|Parallax error|Reading error that averages out|Every reading is 0.3 g too high.
3|A length is (20.0 ± 0.1) cm. What is the percentage uncertainty?|0.5%|0.1%|5%|2%|0.1 ÷ 20.0 × 100 = 0.5%
4|The side of a cube has an uncertainty of 1%. What is the uncertainty in its volume?|3%|1%|0.33%|9%|Volume is side³, so the percentage is multiplied by three.`,
'Physics-1.1.2.CS1': `
1|In which state are particles furthest apart?|Gas|Solid|Liquid|All the same|Gas particles move freely with large gaps between them.
2|What is it called when a solid changes straight into a gas?|Sublimation|Melting|Evaporation|Condensation|Solid carbon dioxide and iodine do this.
2|Why does sweating cool you?|The fastest water molecules escape and take energy with them|Sweat is colder than air|Sweat blocks the Sun|Water reacts with skin|Evaporation lowers the average energy of the liquid that is left.
3|Why does food cook faster in a pressure cooker?|Water boils at a higher temperature under high pressure|Steam leaves faster|The food melts|Water boils at a lower temperature|Hotter water cooks food more quickly.
4|What is plasma?|A hot gas of ions and free electrons|A very cold solid|A liquid metal|A mixture of two gases|Lightning and the Sun contain plasma.`,
'Physics-1.1.4.CS1': `
1|What does Newton's first law describe?|Inertia|Gravity|Friction|Pressure|A body keeps its state of motion unless a resultant force acts.
2|A book rests on a table. The table pushes up on the book. What is the reaction pair of this force?|The book pushing down on the table|The weight of the book|The weight of the table|The Earth pulling the table|Newton's third law pairs act on two different bodies.
2|What is the acceleration of a 4 kg trolley pulled by a resultant force of 10 N?|2.5 m/s²|40 m/s²|0.4 m/s²|6 m/s²|a = F ÷ m = 10 ÷ 4
3|A 60 kg person stands in a lift that accelerates upwards at 2 m/s². What does the scale read? (g = 10 m/s²)|720 N|600 N|480 N|120 N|N − 600 = 60 × 2, so N = 720 N.
4|A horse pulls a cart and the cart pulls back equally. Why can they still move?|The two forces act on different bodies|The horse is heavier|The cart pulls later|Friction is zero|Only the forces on the cart decide how the cart moves.`,
'Physics-1.2.2.CS2': `
2|A ray passes through the centre of curvature and hits a concave mirror. Where does it go?|Straight back along its own path|Through the focus|Along the axis|It is absorbed|It meets the mirror at right angles.
2|The radius of curvature of a mirror is 30 cm. What is its focal length?|15 cm|30 cm|60 cm|10 cm|f = r ÷ 2
2|What kind of image does a convex mirror give of a real object?|Virtual, upright and smaller|Real and inverted|Virtual and larger|Real and larger|This is true for every position of the object.
3|An object is 20 cm from a concave mirror of focal length 15 cm. How far away is the image?|60 cm|35 cm|8.6 cm|5 cm|1/v = 1/15 − 1/20 = 1/60
4|An image is real and the same size as the object. Where is the object in front of a concave mirror?|At the centre of curvature|At the focus|Between the focus and the mirror|Very far away|At r = 2f the image is also at 2f.`,
'Physics-1.2.2.CS3': `
1|What happens to a ray that goes from air into glass at an angle?|It bends towards the normal|It bends away from the normal|It stops|It turns back|Light slows down in glass.
2|The angle in air is 45° and the angle in glass is 28°. What is the refractive index?|1.51|0.66|1.61|17|sin 45° ÷ sin 28° = 1.51
2|When does total internal reflection happen?|When light in the denser medium meets the surface above the critical angle|When light enters glass|At every angle|Only in mirrors|Both conditions are needed.
3|The refractive index of a glass is 1.5. What is its critical angle?|42°|48°|33°|67°|sin c = 1 ÷ 1.5
4|Light travels at 3.0 × 10⁸ m/s in air. How fast does it travel in water of index 1.33?|2.3 × 10⁸ m/s|4.0 × 10⁸ m/s|3.0 × 10⁸ m/s|1.3 × 10⁸ m/s|v = c ÷ n`,
'Physics-1.3.1.CS1': `
1|Which of these is an insulator?|Rubber|Copper|Silicon|Aluminium|It has almost no free electrons.
2|What is an intrinsic semiconductor?|A pure one with nothing added|One with phosphorus added|A metal that is very cold|One with only holes|It has equal numbers of electrons and holes.
2|Why is glass a poor conductor?|Its electrons are held tightly in bonds|It has no electrons|Its atoms are too light|It is transparent|There is a wide energy gap between bound and free electrons.
3|In p-type silicon, what carries most of the current?|Holes|Free electrons|Protons|Ions|Boron atoms leave gaps that act as positive carriers.
4|Why does a metal conduct less well when it is hot?|Its vibrating ions scatter the electrons more|It loses its electrons|It gains holes|Its atoms stop moving|The number of free electrons hardly changes.`,
'Physics-1.3.1.CS2': `
1|What is the unit of electric charge?|Coulomb|Ampere|Volt|Ohm|One coulomb is one ampere for one second.
2|A metal sphere on a stand has charge +6 μC. It touches an identical neutral sphere. What charge does each have then?|+3 μC|+6 μC|0|+12 μC|The charge is shared equally.
2|How many electrons make a charge of 1.6 × 10⁻¹⁸ C? (e = 1.6 × 10⁻¹⁹ C)|10|1|100|1.6|1.6 × 10⁻¹⁸ ÷ 1.6 × 10⁻¹⁹ = 10
3|Why do lightning conductors have sharp points?|Charge gathers at points and leaks into the air|Points are cheaper|Points reflect lightning|Points stop the wind|The strong field at a point ionises the air.
4|You bring a positive rod near a neutral sphere and earth the sphere, then remove the earth and the rod. What charge does the sphere have?|Negative|Positive|Zero|It keeps changing|Electrons came up from the earth, attracted by the rod.`,
'Physics-1.3.3.CS1': `
1|What is the end of a diode marked with a band called?|Cathode|Anode|Base|Collector|Current leaves the diode at the cathode.
2|How is a p–n junction connected for forward bias?|p-side to positive and n-side to negative|p-side to negative and n-side to positive|Both sides to positive|Both sides to earth|The supply then pushes carriers towards the junction.
2|What is the empty layer at a p–n junction called?|Depletion layer|Base layer|Outer shell|Insulating cover|Electrons and holes have joined there, so few carriers are left.
3|What happens to the depletion layer in reverse bias?|It gets wider|It gets narrower|It disappears|It melts|The supply pulls carriers away from the junction.
4|An LED needs 2 V and 20 mA. What series resistor suits a 6 V supply?|200 Ω|300 Ω|100 Ω|4 Ω|(6 − 2) ÷ 0.020 = 200 Ω`,
'Physics-1.3.3.CS3': `
1|Which layer of a transistor is the thinnest?|Base|Emitter|Collector|All are equal|Most carriers cross it and reach the collector.
2|A transistor has a base current of 0.05 mA and a collector current of 5 mA. What is its current gain?|100|0.01|250|5.05|5 ÷ 0.05 = 100
2|Which currents add up to the emitter current?|Base and collector currents|Only the base current|Only the collector current|None|I(E) = I(B) + I(C)
3|When a transistor works as a closed switch, what state is it in?|Saturation|Cut-off|Reverse bias|Breakdown|The collector current is as large as the circuit allows.
4|Why is a resistor placed in series with the base?|To limit the base current|To increase the gain|To cool the collector|To store charge|Too much base current destroys the transistor.`,
'Physics-1.4.2.CS1': `
1|What is the charge of an alpha particle?|+2e|−e|0|+e|It is a helium nucleus with two protons.
2|How many neutrons are in carbon-14 (Z = 6)?|8|6|14|20|14 − 6 = 8
2|What stays the same in two isotopes of an element?|The number of protons|The number of neutrons|The mass number|The radioactivity|Isotopes have the same atomic number.
3|Radium-226 (Z = 88) gives out an alpha particle. What is left?|Z = 86, A = 222|Z = 84, A = 222|Z = 89, A = 226|Z = 86, A = 224|Alpha takes away 2 protons and 2 neutrons.
4|Americium-241 gives out alpha particles and is used in smoke alarms. Why is alpha a good choice?|It ionises air well and cannot leave the alarm|It passes through walls|It has no charge|It lasts only a few seconds|Smoke stops the ions, the current falls and the alarm sounds.`,
'Physics-2.1.1.CS2': `
1|What are the dimensions of velocity?|L T⁻¹|L T⁻²|M L T⁻¹|L⁻¹ T|Velocity is length divided by time.
1|What are the dimensions of force?|M L T⁻²|M L T⁻¹|M L² T⁻²|M T⁻²|Force = mass × acceleration.
2|What are the dimensions of energy?|M L² T⁻²|M L T⁻²|M L² T⁻³|M L⁻¹ T⁻²|Energy = force × distance.
2|What are the dimensions of pressure?|M L⁻¹ T⁻²|M L T⁻²|M L² T⁻²|M L⁻² T⁻²|Pressure = force ÷ area.
2|Which of these has no dimensions?|Strain|Stress|Density|Momentum|Strain is a length divided by a length.
2|What are the dimensions of density?|M L⁻³|M L³|M L⁻²|L⁻³|Density = mass ÷ volume.
3|Which equation could be correct from its dimensions? (s distance, u speed, a acceleration, t time)|s = ut + ½at²|s = ut² + at|s = u + at²|s = ut + ½at|Every term must have the dimension L.
3|What are the dimensions of the gravitational constant G in F = Gm₁m₂ ÷ r²?|M⁻¹ L³ T⁻²|M L³ T⁻²|M⁻¹ L² T⁻²|M⁻² L³ T⁻¹|G = F r² ÷ m² = M L T⁻² × L² ÷ M²
4|The period of a pendulum is T = k lˣ gʸ. What are x and y?|x = ½, y = −½|x = 1, y = −1|x = −½, y = ½|x = 2, y = −2|For L: x + y = 0. For T: −2y = 1.
4|What can dimensional analysis not tell you?|The value of a number such as 2π in an equation|If an equation is wrong|The units of a constant|How a quantity depends on length|Pure numbers have no dimensions, so the method cannot see them.`,
'Physics-2.1.1.CS3': `
1|Which of these is a scalar?|Speed|Velocity|Force|Acceleration|Speed has size but no direction.
2|Forces of 10 N east and 6 N west act on a body. What is the resultant?|4 N east|16 N east|4 N west|60 N|Opposite forces subtract.
2|What is the horizontal part of a 20 N force at 60° to the horizontal?|10 N|17.3 N|20 N|34.6 N|20 cos 60° = 10 N
3|A lamp of weight 40 N hangs from two equal strings, each at 30° to the horizontal. What is the tension in each?|40 N|20 N|80 N|23 N|2T sin 30° = 40, so T = 40 N.
4|A boat heads straight across a river at 4 m/s while the water flows at 3 m/s. The river is 80 m wide. How long does the crossing take?|20 s|16 s|27 s|11 s|Only the 4 m/s across the river matters: 80 ÷ 4.`,
'Physics-2.1.2.CS1': `
1|What does Hooke's law say?|Extension is proportional to force up to a limit|Extension is proportional to mass squared|Force is constant|Length never changes|The limit is the limit of proportionality.
2|A spring stretches 4 cm under 2 N. What is its force constant?|50 N/m|0.5 N/m|8 N/m|200 N/m|2 ÷ 0.04 = 50
2|What is the unit of Young's modulus?|N/m²|N/m|N m|No unit|Stress has this unit and strain has none.
3|How much energy is stored in a 200 N/m spring stretched by 0.10 m?|1.0 J|10 J|2.0 J|20 J|½ke² = ½ × 200 × 0.01
4|Two wires of the same metal carry the same load. Wire B is twice as long and twice as thick (in diameter) as wire A. How do their extensions compare?|B stretches half as much|B stretches twice as much|They are equal|B stretches a quarter as much|e = Fl ÷ AE. Length doubles and area becomes four times larger.`,
'Physics-2.1.3.CS1': `
1|What is the acceleration of a projectile in flight, with no air resistance?|g downwards|Zero|g upwards|It keeps changing|Gravity is the only force.
2|What is the vertical velocity of a projectile at its highest point?|Zero|Equal to its launch speed|g|Largest|Only the horizontal velocity is left.
2|A ball leaves a table at 3 m/s and lands 0.4 s later. How far from the table does it land?|1.2 m|0.8 m|7.5 m|3.4 m|3 × 0.4 = 1.2 m
3|A stone is thrown at 20 m/s at 30° above the ground. What is its greatest height? (g = 10 m/s²)|5 m|10 m|20 m|15 m|(20 sin 30°)² ÷ 20 = 100 ÷ 20
4|A stone is thrown level at 15 m/s from a 20 m cliff. How fast does it hit the ground? (g = 10 m/s²)|25 m/s|20 m/s|35 m/s|15 m/s|Vertical speed is 20 m/s, and √(15² + 20²) = 25.`,
'Physics-2.1.3.CS2': `
1|What is the unit of angular velocity?|rad/s|m/s|rad|m/s²|It is the angle turned in each second.
2|A body goes round at constant speed. What is true of its velocity?|It changes, because its direction changes|It is constant|It is zero|It increases|So the body is accelerating.
2|What is the angular velocity of a wheel that turns 5 times each second?|31.4 rad/s|5 rad/s|10 rad/s|0.2 rad/s|2π × 5
3|A 2 kg mass moves at 3 m/s in a circle of radius 0.5 m. What is the centripetal force?|36 N|12 N|18 N|3 N|mv² ÷ r = 2 × 9 ÷ 0.5
4|A bucket of water is swung in a vertical circle of radius 0.9 m. What is the least speed at the top so that no water falls? (g = 10 m/s²)|3 m/s|9 m/s|1 m/s|6 m/s|Gravity alone gives the inward force: v² = rg = 9.`,
'Physics-2.1.4.CS1': `
1|Where is friction useful?|Between shoes and the ground|Between a piston and its cylinder|In a wheel bearing|Between a boat and water|Without it you could not walk.
2|A 50 N box just starts to move with a 20 N pull. What is the coefficient of static friction?|0.40|2.5|0.60|1000|20 ÷ 50
2|What reduces friction in an engine?|Oil|Sand|Rougher parts|Tighter bolts|A film of oil keeps the metal parts apart.
3|A 10 kg box is pushed along a floor with 60 N. The friction is 40 N. What is its acceleration?|2 m/s²|6 m/s²|4 m/s²|10 m/s²|(60 − 40) ÷ 10
4|A box is turned onto its smaller face. What happens to the friction?|It stays about the same|It doubles|It halves|It falls to zero|Friction depends on the normal force and the surfaces, not on the area.`,
'Physics-2.2.1.CS1': `
1|What is the unit of specific heat capacity?|J/kg K|J/kg|J/K|W/m K|It is the heat for 1 kg and 1 K.
2|What is the difference between heat capacity and specific heat capacity?|Specific heat capacity is for 1 kg|Heat capacity is for 1 kg|There is none|Specific heat capacity is only for water|Heat capacity = mass × specific heat capacity.
2|How much heat melts 0.5 kg of ice at 0 °C? (L = 336 000 J/kg)|168 000 J|672 000 J|336 000 J|1680 J|0.5 × 336 000
3|A 100 W heater warms 1 kg of a liquid by 10 K in 200 s. What is its specific heat capacity?|2000 J/kg K|200 J/kg K|20 000 J/kg K|500 J/kg K|100 × 200 ÷ (1 × 10)
4|Why does steam at 100 °C burn worse than water at 100 °C?|It also gives out latent heat when it condenses|It is hotter|It moves slower|It has a higher density|Condensing 1 g of steam gives about 2260 J before it even cools.`,
'Physics-2.3.1.CS1': `
1|What is an electric field line?|The direction of the force on a positive charge|The path of an electron|A line of equal voltage|A wire|Lines leave positive charges and end on negative ones.
2|A force of 0.02 N acts on a charge of 5 μC. What is the field strength?|4000 N/C|100 N/C|0.1 N/C|250 N/C|0.02 ÷ 5 × 10⁻⁶
2|What is the unit of electric field strength?|N/C|C/N|J/C|N m|It is the force on each coulomb.
3|Plates 5 mm apart have 100 V across them. What is the field between them?|20 000 V/m|500 V/m|20 V/m|0.5 V/m|E = V ÷ d = 100 ÷ 0.005
4|How much work is done moving 2 μC through a potential difference of 500 V?|1.0 × 10⁻³ J|2.5 × 10² J|4.0 × 10⁻⁹ J|1.0 × 10³ J|W = QV`,
'Physics-2.3.2.CS1': `
1|Which rule gives the direction of the force on a current in a magnetic field?|Fleming's left-hand rule|Right-hand grip rule|Lenz's law|Ohm's law|Thumb force, first finger field, second finger current.
2|What force acts on a 0.2 m wire carrying 3 A at right angles to a 0.5 T field?|0.30 N|3.7 N|1.2 N|0.03 N|BIL = 0.5 × 3 × 0.2
2|What is the unit of magnetic flux density?|Tesla|Weber|Henry|Newton|1 T gives 1 N on 1 m of wire carrying 1 A.
3|A 10 cm wire carrying 4 A feels 0.10 N at 30° to a field. How strong is the field?|0.50 T|0.25 T|0.29 T|4.0 T|0.10 ÷ (4 × 0.10 × sin 30°)
4|A 5 g wire, 0.10 m long, floats in a 0.25 T field. What current flows? (g = 10 m/s²)|2.0 A|0.20 A|20 A|0.5 A|BIL = mg, so I = 0.05 ÷ (0.25 × 0.10)`,
'Physics-2.3.2.CS2': `
1|What does the split-ring commutator of a d.c. motor do?|It reverses the current in the coil every half turn|It increases the voltage|It cools the coil|It stops the motor|So the coil keeps turning the same way.
2|Two parallel wires carry currents in the same direction. What do they do?|Attract each other|Repel each other|Nothing|Turn at right angles|Each wire sits in the magnetic field of the other.
2|Which parts press against the commutator to carry current into the coil?|Carbon brushes|Iron core|Magnets|Springs of copper|They let the coil turn without twisting the wires.
3|A coil of 50 turns and area 0.01 m² carries 2 A in a 0.3 T field. What is the largest torque?|0.30 N m|0.006 N m|3.0 N m|0.60 N m|0.3 × 2 × 0.01 × 50
4|Why does a motor take a large current when it starts?|There is no back e.m.f. yet|The coil is cold and has no resistance|The magnet is stronger|The brushes are closed|The back e.m.f. grows as the coil speeds up.`,
'Physics-2.3.2.CS3': `
1|Which particles are bent in an electric field?|Charged particles|All particles|Neutrons only|Photons|A neutral particle feels no electric force.
2|What path does an electron follow between charged parallel plates?|A parabola|A circle|A straight line along the plates|A spiral|The force is constant, like gravity on a thrown ball.
2|What force acts on a charge at rest in a magnetic field?|Zero|qB|qvB|Bq²|A magnetic field acts only on moving charges.
3|What force acts on a 1.6 × 10⁻¹⁹ C charge moving at 2 × 10⁶ m/s at right angles to 0.5 T?|1.6 × 10⁻¹³ N|3.2 × 10⁻¹³ N|1.6 × 10⁻¹⁹ N|6.4 × 10⁻¹³ N|F = qvB
4|Crossed fields of 2.0 × 10⁴ V/m and 0.01 T let a beam pass straight. How fast are the particles?|2.0 × 10⁶ m/s|2.0 × 10² m/s|5.0 × 10⁻⁷ m/s|2.0 × 10⁴ m/s|v = E ÷ B`,
'Physics-2.3.3.CS1': `
1|Which of these is an analogue device?|A mercury thermometer|A digital watch|A calculator|A light switch|Its reading can take any value on the scale.
2|What is 1101₂ in decimal?|13|11|14|26|8 + 4 + 0 + 1
2|What is 20 in binary?|10100|10010|11000|10110|16 + 4
3|What is 1011₂ + 0110₂?|10001₂|1101₂|11111₂|10101₂|11 + 6 = 17
4|A temperature sensor uses 4 bits to cover 0 °C to 75 °C. What is the smallest step it can show?|5 °C|4 °C|18.75 °C|1 °C|4 bits give 16 levels and 15 steps: 75 ÷ 15.`,
'Physics-2.3.3.CS2': `
1|How many rows does the truth table of a gate with two inputs have?|4|2|3|8|The inputs are 00, 01, 10 and 11.
2|What does a NOT gate give when its input is 1?|0|1|2|Nothing|It inverts the input.
2|Which gate gives 0 only when both inputs are 1?|NAND|NOR|OR|XOR|It is an AND gate followed by a NOT gate.
3|An alarm must sound if a door OR a window opens, but only when it is switched on. Which gates are needed?|An OR gate followed by an AND gate|Two AND gates only|One NOR gate|Two NOT gates|(door OR window) AND switch
4|Which gate is made when both inputs of a NAND gate are joined?|NOT|AND|OR|XOR|NAND of A with A is NOT A.`,
'Physics-2.3.3.CS3': `
1|What material are most chips made from?|Silicon|Copper|Glass|Iron|It is a semiconductor that is easy to dope.
2|What must be done when an integrated circuit fails?|Replace the whole chip|Solder in a new transistor|Clean its pins with water|Raise the voltage|Its parts are too small to repair.
2|How do you find pin 1 of a chip?|It is beside the dot or notch|It is the longest pin|It is always red|It is in the middle|Pins are then counted anticlockwise from above.
3|A chip holds four NAND gates with two inputs each. How many pins does it need with the power supply?|14|12|8|16|4 × 3 = 12, plus two for the supply.
4|Why must an input of a logic chip never be left unconnected?|It can pick up noise and change at random|It wastes silicon|It short-circuits the output|It makes the chip an amplifier|A floating input has no definite level.`,
'Physics-2.4.1.CS1': `
1|What is a photon?|A packet of light energy|A type of electron|A small proton|A sound wave|Its energy is hf.
2|What must be true of light before it can free electrons from a metal?|Its frequency must be above the threshold|It must be very bright|It must be red|It must shine for a long time|One photon must have enough energy for one electron.
2|What is the energy of a photon of frequency 5.0 × 10¹⁴ Hz? (h = 6.6 × 10⁻³⁴ J s)|3.3 × 10⁻¹⁹ J|1.3 × 10⁻⁴⁸ J|7.6 × 10⁴⁷ J|3.3 × 10⁻¹⁴ J|E = hf
3|The threshold wavelength of a metal is 620 nm. What is its work function? (hc = 1240 eV nm)|2.0 eV|0.5 eV|1.2 eV|5.0 eV|1240 ÷ 620
4|Electrons leaving a metal are stopped by 1.2 V. What was their greatest kinetic energy?|1.2 eV|0.83 eV|2.4 eV|12 eV|Each electron loses 1 eV for each volt.`,
'Physics-2.4.2.CS1': `
1|What unit is used for the activity of a source?|Becquerel|Joule|Volt|Coulomb|One becquerel is one decay each second.
2|What does it mean that radioactive decay is random?|You cannot tell which nucleus will decay next|It happens only at night|It depends on temperature|All nuclei decay together|You can only predict the behaviour of a large number.
2|A sample has 6 × 10²⁰ nuclei. How many are left after two half-lives?|1.5 × 10²⁰|3.0 × 10²⁰|0|0.75 × 10²⁰|Halve it twice.
3|What is the decay constant of an isotope with a half-life of 10 s?|0.069 per second|0.10 per second|6.9 per second|14.4 per second|λ = 0.693 ÷ T½
4|A source has 5.0 × 10⁶ nuclei and a decay constant of 0.002 per second. What is its activity?|1.0 × 10⁴ Bq|2.5 × 10⁹ Bq|5.0 × 10⁶ Bq|4.0 × 10⁻¹⁰ Bq|A = λN`,
'Physics-3.1.1.CS1': `
1|What is the moment of a force?|Force × perpendicular distance from the pivot|Force ÷ distance|Mass × speed|Force × time|Its unit is N m.
2|A 6 N force acts 0.5 m from a pivot. What is its moment?|3 N m|12 N m|6.5 N m|0.08 N m|6 × 0.5
2|What makes an object more stable?|A low centre of gravity and a wide base|A high centre of gravity|A narrow base|A smaller weight|Its weight then stays above the base when it tilts.
3|A uniform 1 m rule balances at the 30 cm mark with 100 g hung at 10 cm. What is its mass?|100 g|50 g|200 g|33 g|100 × 20 = m × 20, because its weight acts at 50 cm.
4|What two conditions keep a body in equilibrium?|No resultant force and no resultant moment|No forces at all|No weight and no friction|Equal masses and equal lengths|Forces may act, but they must cancel in both ways.`,
'Physics-3.1.1.CS2': `
1|What is the unit of gravitational field strength?|N/kg|kg/N|N m|J/kg K|It is the force on each kilogram.
2|What happens to g as you go higher above the Earth?|It gets smaller|It gets larger|It stays the same|It becomes zero at 10 km|You are further from the centre of the Earth.
2|What is escape velocity?|The least speed needed to leave a planet for good|The speed of a satellite in orbit|The speed of sound in space|The top speed of a rocket|For Earth it is about 11 km/s.
3|A planet has twice the mass of Earth and twice its radius. What is g on its surface?|Half of Earth's|Equal to Earth's|Twice Earth's|A quarter of Earth's|g = GM ÷ r² gives 2 ÷ 4.
4|The Earth's radius is 6400 km. At what height above the ground is g one quarter of its surface value?|6400 km|3200 km|12 800 km|1600 km|The distance from the centre must double.`,
'Physics-3.1.1.CS3': `
1|What is a star?|A ball of hot gas that makes its own light|A rock that reflects light|A planet far away|A burning piece of coal|The Sun is the nearest star.
2|What causes day and night?|The Earth turning on its axis|The Earth going round the Sun|The Moon blocking the Sun|Clouds|One turn takes about 24 hours.
2|Where does the Sun get its energy?|Nuclear fusion of hydrogen|Burning coal|Nuclear fission of uranium|Friction|Hydrogen nuclei join to make helium.
3|When does a solar eclipse happen?|When the Moon is between the Sun and the Earth|When the Earth is between the Sun and the Moon|When the Sun is between the Earth and the Moon|Every full moon|The shadow of the Moon falls on the Earth.
4|A planet is 4 times as far from the Sun as Earth. How long is its year?|8 Earth years|4 Earth years|16 Earth years|64 Earth years|T² = r³ = 64, so T = 8.`,
'Physics-3.1.2.CS1': `
1|What is the condition for simple harmonic motion?|Acceleration is proportional to displacement and points to the centre|Speed is constant|Acceleration is constant|Displacement is zero|a = −ω²x
2|Where is the speed of a swinging mass greatest?|At the middle|At the ends|Halfway to the end|It is the same everywhere|All its energy is kinetic there.
2|An oscillation takes 0.5 s. What is its frequency?|2 Hz|0.5 Hz|5 Hz|0.2 Hz|f = 1 ÷ T
3|A mass moves in simple harmonic motion with ω = 4 rad/s and amplitude 0.10 m. What is its greatest speed?|0.40 m/s|1.6 m/s|0.025 m/s|40 m/s|v = ωA
4|A pendulum clock is taken from Accra to the Moon. What happens to it?|It runs slow|It runs fast|It keeps time|It stops at once|g is smaller, so the period is longer.`,
'Physics-3.1.3.CS1': `
1|What is impulse?|Force × time|Force × distance|Mass × acceleration|Force ÷ time|It equals the change of momentum.
2|A 0.5 kg ball hits a wall at 4 m/s and bounces back at 4 m/s. What is its change of momentum?|4 kg m/s|0 kg m/s|2 kg m/s|8 kg m/s|0.5 × (4 − (−4))
2|What kind of collision loses no kinetic energy?|Elastic|Inelastic|Any collision|A collision that makes a sound|Collisions of gas molecules are nearly elastic.
3|A 1000 kg car stops from 20 m/s in 0.1 s. What average force acts?|200 000 N|20 000 N|2000 N|50 000 N|1000 × 20 ÷ 0.1
4|A rocket throws out gas at 2000 m/s, 5 kg each second. What thrust does it get?|10 000 N|400 N|2005 N|1000 N|Force = change of momentum each second = 5 × 2000.`,
'Physics-3.2.1.CS1': `
1|Which expands most for the same rise in temperature?|Gases|Liquids|Solids|All expand equally|Gas particles are hardly held together.
2|A 2 m brass rod warms by 50 K. How much longer does it get? (α = 1.9 × 10⁻⁵ /K)|1.9 mm|0.95 mm|19 mm|3.8 mm|2 × 1.9 × 10⁻⁵ × 50 = 0.0019 m
2|Why does a thick glass often crack when hot water is poured in?|The inside expands before the outside|Glass melts|Water is acidic|The glass contracts all over|Glass conducts heat slowly.
3|How is volume expansivity related to linear expansivity α for a solid?|It is about 3α|It is about α|It is about 2α|It is α³|Length, width and height all expand.
4|Why does ice float on a lake while water at 4 °C stays at the bottom?|Water is densest at 4 °C|Ice is heavier than water|Water at 4 °C is lighter|Ice repels water|Water expands when it cools from 4 °C to 0 °C.`,
'Physics-3.2.2.CS1': `
1|What is the unit of the power of a lens?|Dioptre|Watt|Metre|Joule|Power = 1 ÷ focal length in metres.
2|Two thin lenses of +3 D and −1 D are put together. What is their total power?|+2 D|+4 D|−3 D|+3 D|Powers add.
2|Which lens corrects long sight?|Converging|Diverging|Cylindrical|Flat glass|It adds power, so near objects focus on the retina.
3|An object 4 cm tall is 30 cm from a lens. Its image is 60 cm from the lens. How tall is the image?|8 cm|2 cm|4 cm|6 cm|Magnification = 60 ÷ 30 = 2
4|A diverging lens of focal length 20 cm has an object 20 cm away. Where is the image?|10 cm away, on the same side|10 cm away, on the far side|At infinity|40 cm away, on the same side|1/v = −1/20 − 1/20, so v = −10 cm.`,
'Physics-3.2.2.CS2': `
1|What does the word laser refer to?|Light made by stimulated emission|Light from burning gas|Sound at high pitch|Reflected sunlight|The letters stand for light amplification by stimulated emission of radiation.
2|What does it mean that laser light is monochromatic?|It has one wavelength|It is white|It spreads out quickly|It is always red|All its waves have the same colour.
2|Why must you never look into a laser beam?|It can damage the retina|It is cold|It makes a loud sound|It is radioactive|The eye focuses the beam to a tiny, intense spot.
3|A 2 mW laser is on for 1 minute. How much energy does it give out?|0.12 J|2 J|120 J|0.002 J|0.002 × 60
4|Why can a laser beam read a CD or cut metal when a torch cannot?|Its light is coherent and can be focused to a very small spot|It uses more batteries|Its light travels faster|It has more colours|The energy arrives on a tiny area.`,
'Physics-3.3.1.CS1': `
1|What does Ohm's law say?|Current is proportional to voltage at constant temperature|Voltage is constant|Resistance is proportional to current|Power is constant|It holds for metals and some other conductors.
1|Which meter is connected in parallel?|Voltmeter|Ammeter|Both|Neither|An ammeter goes in series.
2|A 12 V battery drives 0.5 A through a lamp. What is its resistance?|24 Ω|6 Ω|12.5 Ω|0.04 Ω|12 ÷ 0.5
2|How much charge passes when 2 A flows for 1 minute?|120 C|2 C|30 C|0.5 C|Q = It = 2 × 60
2|What is the power of a heater that takes 5 A from 230 V?|1150 W|46 W|235 W|5750 W|P = VI
2|Which graph does a filament lamp give for current against voltage?|A curve that gets less steep|A straight line through zero|A vertical line|A straight line that falls|Its resistance rises as it gets hot.
3|A cell of e.m.f. 1.5 V drives 0.5 A through 2.5 Ω. What is its internal resistance?|0.5 Ω|3.0 Ω|1.0 Ω|2.5 Ω|1.5 ÷ 0.5 = 3.0 Ω in total, so 0.5 Ω is inside.
3|A 60 W lamp is on for 5 hours. How many units (kWh) does it use?|0.30|300|12|3.0|0.060 × 5
4|A graph of terminal voltage against current is a straight line that falls. What does its slope show?|The internal resistance|The e.m.f.|The power|The charge|V = E − Ir, so the gradient is −r.
4|Why does the voltage of a car battery drop while the engine starts?|A very large current flows through its internal resistance|The battery loses its charge at once|The e.m.f. becomes zero|The wires break the circuit|The lost voltage is I × r.`,
'Physics-3.3.1.CS3': `
1|What is a junction in a circuit?|A point where three or more wires meet|A closed path|The end of a battery|A broken wire|A closed path is called a loop.
2|A galvanometer must read larger currents. What is added to it?|A small resistor in parallel|A large resistor in series|A capacitor in series|A second battery|The shunt carries most of the current.
2|Currents of 2 A and 3 A enter a junction and 4 A leaves in one wire. What is in the last wire?|1 A leaving|1 A entering|5 A leaving|9 A leaving|2 + 3 = 4 + 1
3|A loop has cells of 6 V and 2 V facing opposite ways, and 8 Ω in total. What current flows?|0.5 A|1.0 A|0.75 A|2.0 A|(6 − 2) ÷ 8
4|In a balanced Wheatstone bridge, P = 10 Ω, Q = 20 Ω and R = 15 Ω. What is S if P/Q = R/S?|30 Ω|7.5 Ω|25 Ω|300 Ω|S = RQ ÷ P = 15 × 20 ÷ 10`,
'Physics-3.3.2.CS1': `
1|What is the frequency of the mains supply in Ghana?|50 Hz|60 Hz|230 Hz|100 Hz|The supply is about 230 V at 50 Hz.
2|A supply has a peak voltage of 325 V. What is its r.m.s. value?|230 V|460 V|163 V|325 V|325 ÷ √2
2|What is the period of a 50 Hz supply?|0.02 s|50 s|0.05 s|0.2 s|1 ÷ 50
3|A supply is V = 100 sin(314t). What is its frequency?|50 Hz|314 Hz|100 Hz|157 Hz|ω = 2πf, so f = 314 ÷ 6.28
4|What does an r.m.s. current of 2 A mean?|It heats a resistor as much as 2 A of d.c.|Its peak is 2 A|Its average over a cycle is 2 A|It is 2 A at all times|The average of an alternating current over a full cycle is zero.`,
'Physics-3.3.2.CS2': `
1|What is the unit of reactance?|Ohm|Farad|Henry|Watt|It limits current as resistance does.
2|What is the reactance of a 0.5 H coil at 50 Hz?|157 Ω|25 Ω|100 Ω|0.006 Ω|2π × 50 × 0.5
2|How do current and voltage compare in a pure capacitor?|Current leads by 90°|Current lags by 90°|They are in phase|They are 180° apart|In a pure coil the current lags by 90°.
3|What is true at resonance in a series R-L-C circuit?|The two reactances are equal and the current is largest|The current is zero|The resistance is zero|The impedance is largest|Only the resistance limits the current.
4|A coil of 0.1 H and a capacitor of 100 μF are in series. What is the resonant frequency?|50 Hz|316 Hz|10 Hz|100 Hz|1 ÷ (2π√(0.1 × 10⁻⁴)) = 50 Hz`,
'Physics-3.3.3.CS1': `
1|What is the unit of magnetic flux?|Weber|Tesla|Volt|Ampere|Flux = flux density × area.
2|What does an a.c. generator turn into electrical energy?|Kinetic energy|Light energy|Nuclear energy|Sound energy|At Akosombo, falling water turns the generators.
2|The flux through a 200 turn coil changes by 0.03 Wb in 0.1 s. What e.m.f. is induced?|60 V|0.6 V|6 V|600 V|200 × 0.03 ÷ 0.1
3|A 0.5 m rod moves at 4 m/s at right angles to a 0.2 T field. What e.m.f. is induced?|0.40 V|4.0 V|1.6 V|0.10 V|E = BLv
4|A coil of 100 turns and area 0.02 m² turns at 50 rad/s in a 0.1 T field. What is the peak e.m.f.?|10 V|0.1 V|100 V|5 V|NBAω = 100 × 0.1 × 0.02 × 50`,
'Physics-3.3.3.CS2': `
1|What is an inductor?|A coil of wire|Two metal plates|A light sensor|A type of battery|Its magnetic field stores energy.
2|What does an inductor oppose?|Changes in current|Steady current|Voltage|Heat|Its induced e.m.f. acts against the change.
2|The current in a 0.5 H coil changes by 4 A in 0.1 s. What e.m.f. is induced?|20 V|2 V|0.2 V|0.8 V|L × ΔI ÷ Δt = 0.5 × 40
3|The current through a coil is doubled. What happens to the energy stored?|It becomes 4 times larger|It doubles|It halves|It stays the same|E = ½LI²
4|A 2 H coil and a 10 Ω resistor are joined to a battery. What is the time constant?|0.2 s|20 s|5 s|0.05 s|L ÷ R = 2 ÷ 10`,
'Physics-3.3.3.CS3': `
1|What links the two coils of a transformer?|A changing magnetic field|A wire|A chemical reaction|Static charge|The coils are not joined electrically.
2|A transformer has 1000 primary and 50 secondary turns. The input is 240 V. What is the output?|12 V|4800 V|24 V|5 V|240 × 50 ÷ 1000
2|A phone charger has a step-down transformer. How do its coils compare?|The secondary has fewer turns|The secondary has more turns|They are equal|There is only one coil|Fewer turns give a lower voltage.
3|A transformer takes 2 A at 240 V and gives 9 A at 48 V. What is its efficiency?|90%|100%|45%|20%|432 ÷ 480 = 0.90
4|Why is power sent across Ghana at very high voltage?|The current is smaller, so less heat is lost in the cables|High voltage travels faster|It is safer to touch|The cables can be shorter|Heat loss is I²R.`,
'Physics-3.3.4.CS1': `
1|Which component is used to rectify a.c.?|Diode|Resistor|Inductor|Switch|It conducts one way only.
2|How many diodes does a half-wave rectifier need?|1|2|3|4|It uses only one half of each cycle.
2|What is a disadvantage of a half-wave rectifier?|Half of the supply is not used|It needs four diodes|It gives a.c.|It works only with batteries|The output is zero for half of each cycle.
3|Two silicon diodes conduct in a bridge. The peak input is 10 V. What is the peak output?|8.6 V|10 V|9.3 V|11.4 V|Each diode takes about 0.7 V.
4|What keeps the output of a power supply steady when the load changes?|A Zener diode (voltage regulator)|A larger fuse|A longer wire|A second transformer only|A Zener diode holds an almost constant voltage in reverse breakdown.`,
'Physics-3.3.4.CS2': `
1|Which device turns the output of a music amplifier into sound?|Loudspeaker|Microphone|LDR|Transformer|A microphone does the opposite.
2|What do the coupling capacitors in an amplifier do?|Block d.c. and pass the signal|Pass d.c. and block the signal|Raise the supply voltage|Protect the diodes|The bias of the transistor is then not disturbed.
2|Why does a common-emitter amplifier need bias resistors?|To keep the transistor working in its active region|To raise the supply voltage|To protect the loudspeaker|To block the signal|The base must stay near 0.7 V above the emitter.
3|An op-amp inverting amplifier has a 100 kΩ feedback resistor and a 5 kΩ input resistor. What is its gain?|−20|+20|−0.05|−500|Gain = −100 ÷ 5
4|How are the input and output of a common-emitter amplifier related?|They are 180° out of phase|They are in phase|They are 90° apart|They are not related|When the input rises, the collector voltage falls.`,
'Physics-3.3.4.CS3': `
1|Which component senses light in a darkness detector?|LDR|Thermistor|Diode|Capacitor|LDR stands for light dependent resistor.
2|What happens to the resistance of an LDR in the dark?|It rises|It falls|It stays the same|It becomes zero|Light frees charge carriers in it.
2|Why is a transistor used in a darkness detector?|To switch the lamp on when the base voltage is high enough|To make light|To store energy|To measure time|The tiny base current controls a larger current.
3|An LDR of 10 kΩ and a fixed 5 kΩ resistor share 9 V. What voltage is across the LDR?|6 V|3 V|4.5 V|9 V|10 ÷ 15 × 9
4|In a darkness detector the LDR joins the base to earth and a resistor joins the base to the supply. Why does the lamp light in the dark?|The LDR takes a larger share of the voltage, so the base voltage rises|The LDR makes light|The resistor gets smaller|The supply voltage rises|At about 0.7 V the transistor turns on.`,
'Physics-3.4.1.CS1': `
1|Who discovered X-rays?|Wilhelm Röntgen|Isaac Newton|Marie Curie|Albert Einstein|It was in 1895.
2|What does a larger filament current do in an X-ray tube?|It gives more X-rays each second|It gives harder X-rays|It makes X-rays faster|It cools the target|More electrons reach the target.
2|Why does a radiographer stand behind a lead screen?|Lead absorbs X-rays|Lead reflects sound|Lead is cold|Lead makes X-rays|It keeps their own dose low.
3|An X-ray tube works at 100 kV and 20 mA. How much power goes in?|2000 W|2 000 000 W|5 W|200 W|100 000 × 0.020
4|What is the shortest wavelength from a 40 kV tube? (hc = 1.24 × 10⁻⁶ eV m)|3.1 × 10⁻¹¹ m|3.1 × 10⁻⁸ m|5.0 × 10⁻² m|1.2 × 10⁻⁶ m|1.24 × 10⁻⁶ ÷ 40 000`,
'Physics-3.4.2.CS1': `
1|Which fuel is used in most nuclear power stations?|Uranium-235|Carbon-12|Iron-56|Hydrogen gas|A slow neutron makes its nucleus split.
2|What does the moderator in a reactor do?|It slows down neutrons|It absorbs all neutrons|It makes steam directly|It shields people|Slow neutrons cause more fission in uranium-235.
2|What is a chain reaction?|Neutrons from one fission cause more fissions|Atoms join in a long chain|One fission stops the next|Electrons jump between atoms|Each fission gives out two or three neutrons.
3|How much energy comes from 1 g of mass? (c = 3 × 10⁸ m/s)|9 × 10¹³ J|3 × 10⁵ J|9 × 10¹⁶ J|3 × 10¹¹ J|E = mc² = 0.001 × 9 × 10¹⁶
4|Why is fusion so hard to achieve on Earth?|Positive nuclei repel, so very high temperatures are needed|Hydrogen is rare|It gives out no energy|It needs uranium|The nuclei must get very close before the strong force can act.`,
'Chemistry-1.1.1.CS1': `
1|Which particle has a negative charge?|Electron|Proton|Neutron|Nucleus|Its mass is about 1/1840 of a proton.
2|What is the electron configuration of sodium (Z = 11)?|1s² 2s² 2p⁶ 3s¹|1s² 2s² 2p⁷|1s² 2s² 2p⁵ 3s²|1s² 2s² 3s² 3p⁵|The eleventh electron starts the third shell.
2|How many electrons are in an Al³⁺ ion (Z = 13)?|10|13|16|3|13 − 3
3|How many orbitals are in the n = 3 shell?|9|3|6|18|One 3s, three 3p and five 3d orbitals.
4|The configuration of chromium (Z = 24) ends 3d⁵ 4s¹, not 3d⁴ 4s². Why?|A half-filled d subshell is more stable|Chromium has lost an electron|4s cannot hold two electrons|3d is always filled first|Copper shows the same effect with a full 3d¹⁰.`,
'Chemistry-1.1.2.CS1': `
1|What is a saturated solution?|One that can dissolve no more solute at that temperature|A very hot solution|A solution with no solute|A solution that conducts|Extra solid stays at the bottom.
1|Which gas pops with a lighted splint?|Hydrogen|Oxygen|Carbon dioxide|Ammonia|It burns quickly in air to make water.
2|What happens to the solubility of most solids when water is heated?|It increases|It decreases|It stays the same|It becomes zero|Sodium chloride changes very little.
2|What colour flame does sodium give?|Yellow|Lilac|Brick red|Green|Potassium is lilac and calcium is brick red.
2|Which ion gives a white solid with barium chloride and dilute acid?|Sulfate|Nitrate|Chloride|Iodide|Barium sulfate does not dissolve in acid.
2|Which ion gives a blue solid with sodium hydroxide?|Cu²⁺|Fe²⁺|Fe³⁺|Zn²⁺|The solid is copper(II) hydroxide.
3|Solubility falls from 60 g to 35 g per 100 g of water on cooling. How much solid forms from 200 g of water?|50 g|25 g|95 g|70 g|2 × (60 − 35)
3|A white solid with NaOH dissolves in excess NaOH and also in excess ammonia. Which ion is it?|Zn²⁺|Al³⁺|Ca²⁺|Pb²⁺|Aluminium hydroxide does not dissolve in ammonia.
4|The Ksp of AgCl is 1.8 × 10⁻¹⁰. What is its solubility in mol/dm³?|1.3 × 10⁻⁵|1.8 × 10⁻¹⁰|9.0 × 10⁻¹¹|3.6 × 10⁻¹⁰|s² = Ksp, so s = √(1.8 × 10⁻¹⁰)
4|Why does AgCl dissolve less in salt water than in pure water?|The extra chloride ions push the equilibrium back to the solid|Salt water is colder|Sodium reacts with silver|Salt water is acidic|This is the common ion effect.`,
'Chemistry-1.2.1.CS1': `
1|How are elements arranged in the periodic table?|By atomic number|By mass only|By name|By date of discovery|Elements with the same outer electrons fall in one group.
2|An atom has the configuration 2, 8, 6. Where is it?|Period 3, group 16|Period 2, group 16|Period 6, group 3|Period 3, group 6 metals|Three shells and six outer electrons. It is sulfur.
2|Which element is the most electronegative?|Fluorine|Oxygen|Chlorine|Caesium|It is small and nearly has a full shell.
3|Why is Na⁺ smaller than Na?|It has lost its outer shell|It has gained protons|It has lost its nucleus|It has more electrons|The ten electrons left are pulled closer.
4|An element has ionisation energies 578, 1817, 2745 and 11 578 kJ/mol. Which group is it in?|Group 13|Group 1|Group 2|Group 14|The big jump comes after three electrons are removed.`,
'Chemistry-1.2.2.CS1': `
1|What is a covalent bond?|A shared pair of electrons|A transfer of electrons|A sea of electrons|A pull between molecules|Non-metal atoms often bond this way.
2|Which of these is ionic?|MgO|CO₂|CH₄|Cl₂|It is made from a metal and a non-metal.
2|Why do metals conduct electricity?|They have free electrons|Their ions move|They are shiny|They contain water|The electrons drift when a voltage is applied.
3|What kind of bond joins NH₃ to H⁺ in NH₄⁺?|Coordinate (dative) covalent|Ionic|Metallic|Hydrogen|Nitrogen gives both electrons of the shared pair.
4|Why does MgO melt at a much higher temperature than NaCl?|Its ions have double charges and are smaller|It is covalent|It has free electrons|Its molecules are larger|The pull between 2+ and 2− ions is much stronger.`,
'Chemistry-1.2.2.CS2': `
1|Which force acts between all molecules?|London dispersion force|Hydrogen bond|Ionic bond|Metallic bond|It comes from electrons shifting for a moment.
2|Which substance has hydrogen bonds between its molecules?|Ethanol|Methane|Hydrogen sulfide|Chlorine|Hydrogen must be joined to N, O or F.
2|Why is iodine a solid when chlorine is a gas?|Its larger molecules have stronger dispersion forces|Its covalent bonds are stronger|It is ionic|It has hydrogen bonds|More electrons make the forces stronger.
3|Which has the lowest boiling point?|HCl|HF|HBr|HI|HF has hydrogen bonds. HBr and HI have stronger dispersion forces.
4|Pentane boils at 36 °C and its isomer 2,2-dimethylpropane at 10 °C. Why?|Long molecules touch over a larger area|Pentane has hydrogen bonds|The isomer is heavier|Pentane has double bonds|A compact shape has weaker dispersion forces.`,
'Chemistry-1.3.2.CS1': `
1|What is a hydrocarbon?|A compound of carbon and hydrogen only|Any compound of carbon|A mixture of coal and water|A sugar|Methane and benzene are examples.
2|What is the name of CH₃CH₂CH₂OH?|Propan-1-ol|Propanoic acid|Propane|Ethanol|Three carbons with an OH on the end.
2|Which formula belongs to an alkene?|C₃H₆|C₃H₈|C₂H₆|CH₄|Alkenes are CₙH₂ₙ.
3|How many isomers does C₄H₁₀ have?|2|1|3|4|They are butane and 2-methylpropane.
4|What is the IUPAC name of CH₃CH(CH₃)CH₂CH₃?|2-methylbutane|3-methylbutane|Pentane|2-ethylpropane|The longest chain has four carbons. Number from the end nearer the branch.`,
'Chemistry-2.1.2.CS2': `
1|What is a Brønsted–Lowry acid?|A proton donor|A proton acceptor|An electron donor|A source of OH⁻|The proton is an H⁺ ion.
2|What is the conjugate base of HCO₃⁻?|CO₃²⁻|H₂CO₃|CO₂|OH⁻|It is what is left after losing H⁺.
2|What volume of 0.10 mol/dm³ NaOH neutralises 25.0 cm³ of 0.20 mol/dm³ HCl?|50.0 cm³|12.5 cm³|25.0 cm³|100 cm³|0.0050 mol ÷ 0.10 = 0.050 dm³
3|20.0 cm³ of H₂SO₄ needs 30.0 cm³ of 0.10 mol/dm³ NaOH. What is the concentration of the acid?|0.075 mol/dm³|0.15 mol/dm³|0.30 mol/dm³|0.067 mol/dm³|One mole of acid needs two moles of NaOH: 0.0015 ÷ 0.0200.
4|Why is BF₃ called a Lewis acid?|It accepts a pair of electrons|It gives H⁺|It gives a pair of electrons|It dissolves in water|Boron has only six outer electrons.`,
'Chemistry-2.2.2.CS1': `
1|What does VSEPR theory say?|Electron pairs stay as far apart as possible|Atoms attract equally|All molecules are flat|Electrons are shared equally|This decides the shape.
2|What is the shape of SF₆?|Octahedral|Tetrahedral|Linear|Bent|Six pairs point to the corners of an octahedron.
2|How many sigma bonds are in ethene, C₂H₄?|5|6|4|1|Four C–H bonds and one C–C sigma bond, plus one pi bond.
3|What is the hybridisation of nitrogen in NH₃?|sp³|sp²|sp|Not hybridised at all|Three bonding pairs and one lone pair need four orbitals.
4|Why is NH₃ polar but BF₃ not?|NH₃ is a pyramid, so its bond pulls do not cancel|BF₃ has lone pairs on boron|N–H bonds are not polar|BF₃ is ionic|In flat BF₃ the three pulls cancel.`,
'Chemistry-2.3.1.CS1': `
1|What is the formula of ethyne?|C₂H₂|C₂H₄|C₂H₆|CH₄|It has a C≡C triple bond.
2|How many pi bonds are in a triple bond?|2|1|3|0|A triple bond is one sigma and two pi bonds.
2|What does hydrogen with a nickel catalyst do to an alkene?|Turns it into an alkane|Turns it into an alkanol|Breaks the chain|Nothing|This is how vegetable oils are hardened.
3|HBr adds to propene. What is the main product?|2-bromopropane|1-bromopropane|Propane|1,2-dibromopropane|Markovnikov's rule: H joins the carbon that already has more hydrogen.
4|Why does but-2-ene have cis and trans forms but but-1-ene does not?|Each C=C carbon of but-2-ene holds two different groups|But-1-ene has no double bond|But-2-ene is longer|But-1-ene can rotate freely at C=C|One end of but-1-ene has two hydrogen atoms.`,
'Chemistry-2.3.2.CS1': `
1|What is the functional group of the alkanoic acids?|–COOH|–OH|–CHO|–NH₂|Ethanoic acid is CH₃COOH.
2|What is made when ethanol is heated with concentrated sulfuric acid at 170 °C?|Ethene|Ethane|Ethanoic acid|Methane|Water is removed.
2|Which mechanism does methane follow with chlorine in sunlight?|Free radical substitution|Addition|Elimination|Hydrolysis|Light splits chlorine molecules into atoms.
3|Which alkanol is not oxidised by acidified dichromate(VI)?|2-methylpropan-2-ol|Ethanol|Propan-1-ol|Propan-2-ol|A tertiary alkanol has no hydrogen on the carbon that holds the OH.
4|Why does ethanoic acid boil at a higher temperature than ethanol?|Its molecules pair up with two hydrogen bonds|It is ionic|It has no hydrogen bonds|Its molecules are smaller|The pairs act like larger molecules.`,
'Chemistry-3.1.2.CS2': `
1|Which kind of salt gives a neutral solution?|One from a strong acid and a strong base|One from a weak acid and a strong base|One from a strong acid and a weak base|Any salt|Neither of its ions reacts with water.
2|Is potassium carbonate solution acidic, neutral or alkaline?|Alkaline|Acidic|Neutral|It has no pH|Carbonate ions take H⁺ from water.
2|Why is ammonium sulfate fertiliser bad for soil that is already acidic?|Its ions make the soil more acidic|It makes the soil salty and alkaline|It removes water|It is a strong base|NH₄⁺ gives H⁺ to water.
3|What is Kh for ethanoate ions? (Ka = 1.8 × 10⁻⁵, Kw = 1.0 × 10⁻¹⁴)|5.6 × 10⁻¹⁰|1.8 × 10⁻¹⁹|1.8 × 10⁹|5.6 × 10⁻⁵|Kh = Kw ÷ Ka
4|What does heating do to the hydrolysis of a salt?|It increases it|It stops it|It has no effect|It reverses it|Hydrolysis takes in heat, so the equilibrium moves forward.`
  };
  const parse = text => text.trim().split('\n').map(l => { const [level, q, right, a, b, c, why] = l.split('|'); return [+level, q, right, [a, b, c], why, null]; });
  const Bank = Object.fromEntries(Object.entries(TEXT).map(([k, t]) => [k, parse(t)]));
  if (typeof module !== 'undefined') module.exports = Bank; else root.Bank = Bank;
})(this);
