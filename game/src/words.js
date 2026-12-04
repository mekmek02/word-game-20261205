// The game's own dictionary and the letter chunks a round can demand.
// Words are common English, four letters or more, grouped loosely by first letter
// so a player hunting for a disposable first letter has real choices.

export const CHUNKS = [
  'AR', 'EA', 'IN', 'ON', 'ER', 'AN', 'OU', 'AI', 'OO', 'EE',
  'ST', 'CH', 'SH', 'TH', 'ING', 'ED', 'OR', 'AL', 'EN', 'AT',
  'IT', 'UN', 'RE', 'LY', 'OW', 'AY', 'EY', 'IGHT', 'OUND', 'EST',
];

const WORD_TEXT = `
able about above across action actor afraid after again agent agree ahead alarm album alert
alien alike alive alley allow almost alone along aloud alpha altar amber among amount anchor
ancient anger angle animal ankle answer antique anvil anyone apart apple apply apron arch
arena argue arise armor around arrow artist ashore asleep aspect assert asset assign assist
atlas atom attack attend attic attract auction author autumn avenue awake award aware awful
axis azure
baby bacon badge bagel bail bait balance balcony ballad bamboo banana bandage banner bargain
barley barn barrel barrier basket bath battle beacon beagle beam bean bear beard beast
beauty become bedtime beechnut beetle before beggar begin behave behind belief bell belong
below belt bench benefit berry beside best betray better between beyond bicycle bigot billow
binary binder bird birthday biscuit bishop bitter black blade blame blanket blast blaze bleach
blend bless blind blink block blood bloom blossom blouse blow blueberry blunder blush board
boast boat bobbin body boil bold bolt bomb bond bone bonus book boost boot border borrow
boss bother bottle bottom bounce bound bouquet bovine bowl brain branch brave bread break
breath breeze brick bride bridge bright brim bring brink brisk broad broccoli broken bronze
brood brook broom brother brow brown bruise brush bubble bucket budget buffalo bugle build
bulb bulk bullet bundle burden burger burn burst bury bus bush business busy butcher butter
button buyer buzzard byline bypass
cabin cable cactus cage cake calendar call calm camel camera camp canal candle candy cannon
canoe canvas canyon capable capital captain capture caramel carbon cardinal cargo carpet carrot
carry cart cartoon carve cascade case cash castle casual catalog catch cattle cauldron cause
caution cave cavern ceiling celery cement census center century cereal certain chain chair
chalk chamber champion chance channel chant chaos chapter charge charm chart chase chat cheap
check cheese chef cherry chess chest chicken chief child chili chill chimney choice choose
chorus chosen chuckle church churn cider cinema cinnamon circle circus citizen city civil
claim clamp clarify clash class claw clay clean clear clerk clever click client cliff climb
clinic clock clog close cloth cloud clover clown club clue clump coach coast coat cobble
cobra cocoa coconut code coffee coil coin cold collar collect color column combat comedy
comfort comic comma command comment common company compare compass compete complain complete
compose compound computer concern concert conduct cone confess confetti confirm congress connect
consent consist contact contain content contest context control convert cook cookie cool copper
copy coral cord core corn corner correct corridor cost costume cottage cotton couch cough
could council count county couple courage course cousin cover coyote crack cradle craft cram
crane crash crate crave crawl crayon crazy cream credit creek creep crest crew cricket
crime crisp critic crop cross crouch crowd crucial cruel cruise crumb crunch crush crystal
cubby cucumber cuddle culture cupboard curious curl current curtain curve cushion custom cutie
cycle cyclone
dabble dagger daily daisy damage dance dandy danger dare dark darling darn dart dash data
date dawn dazzle dead deal dear death debate debris decade decay decide declare decorate deep
deer defeat defend define degree delay delight deliver delta demand demolish dense dentist deny
depart depend deposit depth deputy derive describe desert design desk despair detail detect
develop device devote diagram dial diamond diary dice diesel diet differ digest digital dignity
diligent dilute dime dinner dinosaur direct dirt dirty discover discuss disease dish dismiss
display distance ditch diver dizzy doctor dodge dogma doll dolphin domain donate donkey donor
doodle door dose double doubt dove dozen draft dragon drain drama drape drastic draw dream
dress drift drill drink drip drive drizzle droll drone drool droop drop drown drum dryad
duck duel duet dull dumble dune dungeon during dusk dust duty dwarf dwell dynamic dynamite
eager eagle early earn earth easel east easy eaten ebony echo eclipse ecology edge edit
editor educate eel eerie effort eggplant ego eight either elbow elder elect elegant element
elephant elevate elite elm else embark emblem emerge emit emotion employ empty enact enchant
encore endear endless endorse endure enemy energy engine english enhance enjoy enough enrich
enroll ensure enter entire entry envelope envy episode equal equip erase error erupt escape
essay essence estate esteem eternal ethics evacuate evade even evening event every evict
evidence evil evoke exact exam example exceed excel except exchange excite excuse execute
exempt exercise exile exist exotic expand expect expel expert explain explode explore export
expose express extend extra exult eyeball eyelid
fable fabric face facet factory fade faint fairy faith falcon fall false fame family famine
famous fancy fangs farce fare farm fashion fasten fatal fate father faucet fault fauna favor
feast feather feature february federal fee feel fellow fence feral fern ferry festival fetch
fever few fiber fiction field fierce fiery fiesta fight figure file fill film filter final
finance finch find fine finger finish fire firm first fiscal fish fissure fist fitness fix
fizz fjord flake flame flank flare flash flat flavor flaw flee fleet flesh flex flick flight
flimsy flinch fling flint flip float flock flood floor flora flour flow fluent fluff fluid
fluke flume flush flute flutter flyer foam focal focus foggy foil fold folk follow fond
food fool foot forage forbid force forest forget fork formal format former fort fortune forum
forward fossil foster foul found fountain foxglove foyer fraction fragile frame fraud freak
free freeze frequent fresh friction friend fringe frisky frog frost frown frozen fruit fudge
fuel fulfill fumble fume fun fungi funnel funny furious furnace furrow fury fuse fusion fuss
future fuzzy
gadget gain galaxy gallery gallop gamble game gaping garage garden garlic garment garnet gasp
gate gather gaudy gauge gaunt gauze gavel gawk gaze gear gecko geek gemstone gender general
genius genre gentle genuine gesture ghost giant gift giggle gilded ginger giraffe girdle girl
give glacier glad glance glare glass gleam glean glide glimpse glint glisten glitter gloat
globe gloom glory glove glow glue glyph gnaw gnome goal goat goblet goddess gold golden
golf gondola gone gong good goose gorgeous gorilla gospel gossip gouge gourd govern gown
grab grace grade grain grand grant grape graph grasp grass grateful grave gravy graze great
greedy green greet grief grill grim grin grind grip grit groan grocer groom groove gross
ground group grove growl grown grubby grudge gruel gruff grumble grunt guard guess guest
guide guild guilt guitar gulf gull gulp gumdrop gunpowder gurgle guru gush gust gutter guyed
gymnast gypsy
habit hackle haddock haft hail hairy half hall halo halt halter hamlet hammer hamper hand
handle handsome handy hangar happen harbor harden hardly harm harness harp harsh harvest haste
hatch haunt haven havoc hawk hazard haze hazel head heal health heap hear heart hearth heat
heaven heavy hedge heel heft height heir held hello helmet help hemp hence herald herb herd
here hero heron herring hesitate hidden hide high highway hike hilarity hill hinder hinge
hint hippo hire history hitch hive hoard hoarse hobby hockey hoist hold hole holiday hollow
holly holy home honest honey honor hood hoof hook hoop hope horizon horn hornet horror horse
hose host hotel hound hour house hover howl hubbub huddle hue huge hull human humble humor
hump hunch hunger hunt hurdle hurl hurry hurt husband hush husk hustle hut hybrid hydrant
hymn hype hyphen
iceberg icicle icon idea ideal idle idol igloo ignite ignore iguana illume image imagine
imitate immune impact impart impel import impose impress improve impulse inch incline income
indeed index indoor induce indulge inert infant infect infer infest inflate inform ingest
inhale inherit initial inject inland inlet inner innocent input inquiry insane insect inside
insist inspect inspire install instant instead insult intact intake integer intend intense
interior intern invent invest invite inward iodine ionize irate iron island isolate issue
itchy item ivory
jacket jade jagged jail jammed january jarred jasmine jaunt javelin jawbone jazz jealous jeans
jelly jennet jeopardy jersey jest jetty jewel jiffy jiggle jigsaw jilted jingle jinx jobless
jockey jogger join joint joke jolly jolt journal journey jovial joyful judge juice jumble
jumbo jumpy jungle junior junket juror justice juvenile
kayak kazoo keel keen keeper kennel kernel kettle keyhole keyword khaki kick kidney kindle
kingdom kiosk kiss kitchen kite kitten kiwi knack knead knee kneel knew knife knight knit
knob knock knot know knuckle koala kohlrabi
label labor lace lack ladder lady lagoon lair lake lamb lament lamp lance land lane lantern
lapel lapse large lark larva lash last latch late lathe latitude laugh laundry lava lavish
lawn lawsuit layer lazy leader leaf leak lean leap learn lease leash least leather leave
lecture ledger leech leek left legacy legal legend leisure lemon lend length lens lentil
leopard lesson letter level lever levy liar liberty library license lichen lidless liege life
lift light liken lilac lily limb limit limp linen linger linguist link lion liquid list
listen litter little live lively liver lizard llama load loan lobster local locate lock lodge
lofty logic lonely long look loom loop loose loot lord lore lorry lose loss lotion lotto
lotus loud lounge louse love lover lowly loyal lozenge lucid lucky luggage lumber lunar lunch
lunge lurch lure lurk lush luster lute luxury lynx lyric
machine madam magnet magpie maid mail main maintain maize major make mammal manage mandolin
maneuver mango mania manner manor mansion mantle manual maple marble march margin marine market
maroon marriage marrow marsh marvel mask mason masquerade mass master match mate material math
matter mature maul mauve maximum maze meadow meal mean measure meat medal media medic meek
meet mellow melody melt member memory menace mend mental mention mentor menu merchant mercy
merge merit merry mesa mesh message metal meter method metro mewling mica middle midge midnight
might mild mile milk mill mimic mince mind mine mingle mini minor mint minute miracle mirror
mirth mischief miser mishap misplace miss mist misuse mitten mixup moan moat mobile mock
model modest modify module moist molar mold mole moment monarch money monitor monkey monster
month monument mood moon moor mop moral morass more morning morsel mortal mosaic moss most
motel moth motion motor motto mound mount mourn mouse mouth move movie much muddy muffin
muggy mule mull multi mumble munch mural murky murmur muscle museum mushroom music muster
mutate mutter muzzle myrrh myself mystery mythic
nail naive naked name napkin narrow nasty nation native nature naughty nausea naval navigate
navy nearby neat nebula neck nectar need needle negate neglect neighbor neither neon nephew
nerve nest nettle network neutral never newt next nice niche nick niece night noble noddle
noise noisy nomad noodle noon norse north nose notable notch note nothing notice notion novel
nowhere nozzle nuance nuclear nudge nuisance numb numeral nurse nutmeg nutrient nuzzle nylon
nymph
oaken oasis oath obey object oblige oboe obscure observe obtain obvious occasion occupy occur
ocean ochre octagon octopus oddly odometer odor offal offend offer office often ogle ogre
oilcan ointment okapi olden olive olympic omega omit once onion online only onset onward
onyx oozing opal open opera opinion oppose optic option oracle orange orbit orchard ordain
order organ origin ornate orphan osprey other otter ouch ought ounce ourself outbid outcome
outcry outdoor outfit outgrow outlaw outlet outline output outrage outset outside outwit oval
oven overcoat overlap overtake overture owe owl oxbow oxide oyster ozone
pace pack paddle padlock pagan pageant pail pain paint pair palace pale palette palm pamper
pancake panda panel panic pantry paper parade parcel pardon parent pariah parish park parley
parlor parody parrot parse part partner party passage passion past paste pastry pasture patch
path patio patrol patron pattern pause pavilion pawl payment peace peach peak peanut pearl
peasant pebble pecan pedal peddle peek peel peer pegasus pelican pelt penchant pencil pendant
penguin penicillin penny pension people pepper perceive perch perfect perform perfume perhaps
peril period perish perk permit perplex person peruse pest petal petition petty phantom phase
phone photo phrase piano pickle picnic picture piece pierce piety piggy pigeon pigment pike
pilgrim pill pilot pimple pinch pine pink pinnacle pioneer pipe pirate pitch pivot pixel
pizza placard place plaid plain plan plane planet plank plant plaster plastic plate plateau
platform play plaza plead pleasant please pledge plenty pliers plight plod plot plover plow
pluck plug plum plume plump plunder plunge plural plush poach pocket poem poet point poise
poison polar pole police policy polish polite pollen polo pond ponder pony pool poplar popular
porch pore pork portal portion portrait pose position possess post potato potent potion pouch
pound pour pout powder power praise prance prank prattle prawn preach precise predict prefer
prefix premise premium prepare present press pretend pretty prevent price prick pride priest
primary prime prince print prior prison private prize probe problem proceed process produce
profess profit program progress project prologue prolong promise prompt proof proper prose
prosper protect proud prove prowl proxy prude prune pry psalm public puddle puffin pulley
pulse pumice pump punch pupil puppy purchase pure purge purity purple purpose purse pursue
push puzzle pyramid python
quack quail quaint quake qualify quality qualm quandary quantum quarrel quarry quarter quartz
quash quasi quaver quay queen queer quell quench query quest question queue quick quid quiet
quill quilt quip quirk quite quota quote quoth
rabbit raccoon race rack radar radiant radio radish raffle raft rage raid rail rain raise
rally ramify ramp ranch random range rank ransom rant rapid rare rash rasp rate rather
rattle raven ravine raw ray razor reach react read ready realm reap rear reason rebel recall
recent recess recipe recite reckon reclaim recline record recount recover recruit rectangle
recycle redeem reduce reed reef reel refer refine reflect reform refrain refresh refuge refuse
regain regal regard region regret regular rehearse reign rein relax relay release relic relief
relish rely remain remark remedy remember remind remote remove render renew renown rent repair
repeat repel replace reply report repose request require rescue resemble reserve reset resign
resist resolve resort resource respect respond rest restore result retain retire return reunion
reveal revenue review revive revoke revolt reward rewind rhapsody rhetoric rhyme rhythm ribald
ribbon rice rich rid riddle ride ridge rifle right rigid rigor rile rim rind ring rinse
riot ripe ripple rise risk rival river rivet road roam roar roast robe robin robust rock
rocket rodeo rogue role roll roof rookie room roost root rope rosary rose roster rotunda
rough round route rove rowdy royal rubble rudder rude rueful ruffle rug ruin rule rumble
rumor runaway rune rung runner rural rush rust rustic rutty rye
sable sack sacred saddle sadly safe saga sage sail saint salad salary sale salmon salon salt
salute salvage same sample sanction sand sane sapphire sarcasm sardine sash satchel satin
satisfy sauce sauna savage save savor savvy saxophone say scale scalp scan scar scare scarf
scatter scene scent scheme scholar school science scissors scoff scold scoop scope scorch score
scorn scotch scour scout scowl scramble scrap scratch scream screen screw scribble scribe script
scroll scrub sculpture sea seal seam search season seat secede second secret section secure
seed seek seem segment seize select self sell semester senator send senior sense sentence
separate sequel series serious sermon serpent serve session settle seven severe sew sewer
shack shade shadow shaft shake shallow shame shampoo shape share shark sharp shatter shave
sheaf shear shed sheep sheer sheet shelf shell shelter shepherd sheriff shield shift shine
shingle shiny ship shiver shoal shock shoe shoot shop shore short shout shove shovel show
shower shred shrewd shriek shrill shrimp shrine shrink shroud shrub shrug shuffle shun shunt
shush shut shuttle shy sibling sick side sidle siege sieve sigh sight sign signal silence
silk silly silo silver similar simple since singe single sink sip siren sister sitcom site
situate sixteenth size skate sketch skew skid skill skin skirt skit skulk skull skunk slack
slam slant slap slash slate sled sleek sleep sleet slender slice slick slide slight slim
slimy sling slink slip slit slogan slope slot sloth slow sludge slug slumber slump slung
slunk slur slush slyly smack small smart smash smear smell smelt smile smirk smite smith
smock smoke smooth smother smudge smug snack snail snake snap snare snarl snatch sneak sneer
sneeze snicker sniff snip snipe snitch snoop snooze snore snort snout snow snub snug soapy
soar soccer social sock soda sofa soft soggy soil solar solder soldier sole solid solo solve
somber some sonata song sonic soon soothe sorbet sore sorrow sort soul sound soup sour
south souvenir sow space spade span spare spark sparrow sparse spasm spawn speak spear special
species speck speech speed spell spend sphere spice spider spike spill spin spine spiral spirit
spite splash splat spleen splendid split spoil spoke sponge spook spool spoon sport spot
spouse spout sprain sprawl spray spread spring sprinkle sprint sprout spruce sprung spun spur
spy squab squad squall square squash squat squeak squeal squeeze squib squid squint squirm
squirrel squirt stable stack stadium staff stage stagger stain stair stake stale stalk stall
stamp stand staple star stare stark start stash state station statue status stave stay steady
steak steal steam steel steep steer stem step stereo stern stew stick stiff still sting
stink stint stir stitch stock stoic stoke stole stomp stone stoop stop store storm story
stout stove strain strand strap straw stray streak stream street stress stretch strew stride
strife strike string strip strive stroke stroll strong strum strut stub stuck stud study
stuff stump stun stunt sturdy style suave subject submit suburb succeed such suction sudden
suede suffer sugar suggest suit suite sulk sullen sulphur sumac summary summer summit summon
sunbeam sunday sundial sunk sunny sunset super supper supple supply supreme sure surf surge
surly surmise surpass surplus surprise surround survey survive suspect sustain swab swagger
swallow swamp swan swap swarm sway swear sweat sweep sweet swell swept swift swim swing
swipe swirl switch swivel swoon swoop sword sworn sylvan symbol symptom syrup system
table taboo tack tactic tadpole taffy tagtail tailor taint take tale talent talk tall talon
tame tamp tantrum tapir tardy target tariff tarry tart task taste tasty tattoo taunt tavern
tawny teach teak teal team teapot tear tease teatime tedious teem teen teeter teflon telegraph
telescope tell temper temple tempo tempt tenable tenant tend tender tennis tenor tense tent
tepid term terrace terrible terrify territory terror terse test text textile than thank thaw
theater theft their theme then theory therapy thermal thesis thick thief thigh thimble thin
thing think third thirst thirteen thirty thistle thong thorn thorough thought thousand thrash
thread threat three thresh threshold thrice thrift thrill thrive throat throne throng throttle
through throw thrush thrust thud thumb thump thunder thus thwart thyme tiara tick ticket
tickle tidal tide tidy tie tiger tight tile till tilt timber time timid tincture tinder
tinge tingle tinker tint tiny tiptoe tirade tire tissue titan title toast tobacco today
toffee together toilet token told toll tomato tomb tome tone tong tongue tonic tonight too
tool tooth topaz topic topple torch torment torn tornado torpedo torpor torrent tortoise toss
total totem touch tough tour tousle tout towel tower town toxic toy trace track trade
tradition traffic tragic trail train trait tramp trance transfer transform transit translate
transmit transport trap trash travel tray tread treasure treat treaty trek tremble trench
trend trespass trestle triad trial tribe tributary trick trident trifle trigger trill trim
trio trip trite triumph trod troll trombone troop trophy tropic trot trouble troupe trouser
trout trove truce truck true truly trump trunk trust truth try tuba tube tuck tuesday
tuft tug tulip tumble tumor tuna tundra tune tunnel turban turbine turbulent turf turkey
turmoil turn turret turtle tusk tutor tutu twang tweak tweed tweezers twelfth twelve twenty
twice twig twilight twin twine twinge twinkle twirl twist twitch twofold tycoon type typhoon
typical tyrant
udder ugly ukulele ulcer ultimate umbrella umpire unable unaware unbolt unborn uncanny uncle
uncoil uncover under undo undue unease uneven unfair unfold unglue unhappy unholy unicorn
uniform union unique unit unite unity universal universe unknown unless unlike unlock unmake
unmask unmet unnerve unopened unpack unplug unreal unripe unroll unruly unsafe unseat unsold
unsure untie until untold untune unused unveil unwind unwrap upbeat upcoming update upgrade
uphold upkeep upland upload upon upper upright upset upshot upside upstart uptown upward uranium
urban urchin urge urgent urine usage usher usual utensil utmost utter
vacant vacate vaccine vacuum vagabond vague vain valance vale valiant valid valley valor value
valve vampire vanity vanish vanquish vapor variable various varnish varsity vary vase vast
vault vaunt veal vector veer vegetable vehicle veil vein velour velvet vendor veneer venture
venue verbal verbatim verdict verge verify vermin vermouth versa verse version versus vertex
vertical very vessel vest veteran veto vexed vial vibrant vicar vice vicinity victim victory
video view vigil vigor villa village villain vine vintage vinyl viola violet violin viper
viral virgin virtue virus visa visible vision visit visor vista vital vivid vixen vocal
vogue voice void volcano volley volt volume vomit voodoo vortex vote vouch vowel voyage
vulgar vulture vying
waddle wafer waffle waft wage wager waggle wagon waist wait waive wake walk wall walnut
walrus wander want ward ware warm warn warp warrant warrior wart wary wash wasp waste watch
water wattle wave waver waxen waylay wayward weak wealth weapon wear weary weave webbed
wedding wedge weed weekend weep weigh weird welcome weld welfare well west wetly whale wharf
what wheat wheel wheeze when where which whiff while whim whine whip whirl whisk whisper
whistle white whittle whiz whole whoop whose why wide widow width wield wife wild willow
wilt wily wimp winch wind window windy wine wing wink winner winter wipe wired wisdom
wise wish wisp witch withdraw wither within without witness witty wizard wobble woe wolf
woman wonder wood woofer wool word work world worry worse worship worth wound woven wrap
wrath wreath wreck wrench wrestle wretched wriggle wring wrinkle wrist write wrong wryly
xenon xerox xylem xylophone
yacht yack yak yam yank yard yarn yawn year yearly yearn yeast yell yellow yelp yen yield
yodel yoga yogi yoke yolk yonder yore young youth yowl yucca yummy yurt
zany zeal zealot zebra zenith zephyr zero zest zesty zigzag zinc zipper zircon zone zoo
zoom zucchini
`;

export const WORDS = [...new Set(WORD_TEXT.trim().split(/\s+/).map((w) => w.toUpperCase()))]
  .filter((w) => w.length >= 4 && w.length <= 12);
export const WORD_SET = new Set(WORDS);
