import React, { useState, useMemo, useRef } from 'react';
import {
  User,
  ChevronRight,
  Filter,
  CheckCircle2,
  Circle,
  AlertCircle,
  Search,
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  Book,
  Lock,
  Printer,
  Files
} from 'lucide-react';

// --- SKILL DEFINITIONS ---
const SKILL_INFO = {
  "Consonants": { desc: "Recognition and production of primary consonant sounds.", ex: "b, m, t, s" },
  "Short a": { desc: "The /a/ sound typically found in closed syllables.", ex: "cat, map, dad" },
  "short a": { desc: "The /a/ sound in closed syllables.", ex: "fan, bat, cap" },
  "short i": { desc: "The /i/ sound in closed syllables.", ex: "pig, sit, win" },
  "short o": { desc: "The /o/ sound in closed syllables.", ex: "hot, pot, log" },
  "short u": { desc: "The /u/ sound in closed syllables.", ex: "bug, rug, nut" },
  "short e": { desc: "The /e/ sound in closed syllables.", ex: "bed, net, hen" },
  "sh": { desc: "Digraph 'sh' making the /sh/ sound.", ex: "ship, fish, shop" },
  "ch": { desc: "Digraph 'ch' making the /ch/ sound.", ex: "chip, much, chin" },
  "th": { desc: "Digraph 'th' making voiced and unvoiced sounds.", ex: "this, bath, thin" },
  "wh": { desc: "Digraph 'wh' making the /w/ sound.", ex: "whale, when, whip" },
  "ang,ing,ong,ung": { desc: "Welded (glued) sounds with nasal 'ng'.", ex: "bang, ring, song, lung" },
  "ank,ink,onk,unk": { desc: "Welded (glued) sounds with nasal 'nk'.", ex: "bank, pink, honk, junk" },
  "close syllables": { desc: "Syllables ending in a consonant with a short vowel.", ex: "cat, pic-nic, rab-bit" },
  "ff,ll,ss": { desc: "The 'Floss Rule': doubling f, l, or s after a short vowel.", ex: "puff, hill, miss" },
  "al": { desc: "The welded sound /ol/.", ex: "ball, salt, walk" },
  "wa": { desc: "The /w/ sound influencing the 'a' to sound like /o/.", ex: "wasp, water, wash" },
  "qu": { desc: "Digraph 'qu' making the /kw/ sound.", ex: "queen, quit, quiz" },
  "ck": { desc: "Digraph 'ck' used after a short vowel at the end of a word.", ex: "duck, lock, back" },
  "tch": { desc: "Trigraph 'tch' used after a short vowel.", ex: "catch, pitch, match" },
  "a-e,i-e,o-e,u-e,e-e": { desc: "Vowel-Consonant-e (Magic E) making the vowel long.", ex: "cake, bike, hope, cute" },
  "Vowel-se": { desc: "Words ending in -se where 's' often makes the /z/ sound.", ex: "nose, wise, rise" },
  "open syllables (so,he,fly)": { desc: "Syllables ending in a single vowel, making the vowel long.", ex: "go, me, hi, fly" },
  "exceptions (ild,old,ind,ost,oll)": { desc: "Closed syllables that violate the short vowel rule.", ex: "wild, cold, find, post" },
  "ay": { desc: "Vowel team 'ay' making the long /a/ sound at the end of words.", ex: "play, day, stay" },
  "-ed": { desc: "Suffix -ed representing past tense (sounds: /t/, /d/, /ed/).", ex: "jumped, played, rented" },
  "suffixes -s,-es,-ing,-er,-est,-en,-ish, -ly,-y,-ful,-ness, -less": { desc: "Common suffixes that change word meaning or part of speech.", ex: "cats, wishing, teacher, fastest" },
  "twin-consonant syllable division": { desc: "Dividing syllables between double consonants.", ex: "rab-bit, muf-fin" },
  "non-twin- consonant syllable division": { desc: "Dividing syllables between two different consonants.", ex: "cac-tus, nap-kin" },
  "ou": { desc: "Vowel team 'ou' making the /ow/ sound.", ex: "out, cloud, shout" },
  "prefix a-": { desc: "The prefix 'a-' making the schwa sound /uh/.", ex: "a-way, a-bout, a-round" },
  "ea": { desc: "Vowel team 'ea' (can be long e, short e, or long a).", ex: "eat, bread, steak" },
  "consonant -le syllables": { desc: "Stable final syllable type typically found at the end of words.", ex: "ta-ble, bub-ble, can-dle" },
  "oa": { desc: "Vowel team 'oa' making the long /o/ sound.", ex: "boat, soap, road" },
  "ai": { desc: "Vowel team 'ai' making the long /a/ sound.", ex: "rain, wait, tail" },
  "ee": { desc: "Vowel team 'ee' making the long /e/ sound.", ex: "feet, see, tree" },
  "oo": { desc: "Vowel team 'oo' making /u/ (moon) or /u/ (book).", ex: "food, moon, look, book" },
  "igh": { desc: "Trigraph 'igh' making the long /i/ sound.", ex: "high, night, light" },
  "ie": { desc: "Vowel team 'ie' making long /i/ or long /e/.", ex: "pie, tie, chief" },
  "soft c": { desc: "Letter 'c' making the /s/ sound before e, i, or y.", ex: "cent, city, cycle" },
  "soft g": { desc: "Letter 'g' making the /j/ sound before e, i, or y.", ex: "gem, giant, gym" },
  "er,ur,ir,ear,wor": { desc: "R-controlled vowels (Bossy R).", ex: "her, fur, bird, earth, work" },
  "dge": { desc: "Trigraph 'dge' making /j/ after a short vowel.", ex: "fudge, bridge, edge" },
  "s = /z/": { desc: "Letter 's' making the /z/ sound.", ex: "rose, is, has" },
  "ow": { desc: "Vowel team 'ow' making /ow/ or /o/.", ex: "cow, snow, plow" },
  "kn": { desc: "Silent 'k' before 'n'.", ex: "knee, know, knife" },
  "oe": { desc: "Vowel team 'oe' making the long /o/ sound.", ex: "toe, doe" },
  "or": { desc: "R-controlled vowel.", ex: "fork, corn" },
  "ar": { desc: "R-controlled vowel.", ex: "car, star" },
  "prefix a-,ending -a, suffix -able": { desc: "Schwa sound 'a' in various positions.", ex: "a-long, so-da, reli-able" },
  "ph": { desc: "Digraph 'ph' making the /f/ sound.", ex: "phone, graph" },
  "ought,aught": { desc: "Complex vowel patterns making the /ot/ sound.", ex: "bought, caught" },
  "ue,ew,tu": { desc: "Vowel patterns making /u/ or /yu/.", ex: "blue, new, statue" },
  "oi,oy": { desc: "Vowel diphthongs making the /oi/ sound.", ex: "coin, toy, boil" },
  "aw,au": { desc: "Vowel patterns making the /o/ sound.", ex: "saw, auto, paw" },
  "ey": { desc: "Vowel team making long /e/ or long /a/.", ex: "key, they" },
  "kn,wr,mb,gh,gu": { desc: "Silent letters and digraphs.", ex: "wrist, lamb, ghost, guess" },
  "suffix -age": { desc: "Suffix '-age' typically making the /ij/ sound.", ex: "package, luggage" },
  "open syllables (a/CB,i/CV,o/CV,u/CV,e/CV)": { desc: "Vowel-Consonant-Vowel syllable division.", ex: "ba-by, ti-ger, ro-bot" },
  "Letter Names (Phonogram Review)": { desc: "Assessment of letter name recognition for primary consonants (d, p, k, b, t, c).", ex: "Identifying d, p, k, b, t, c by name" },
  "Letter Names 2 (Phonogram Review)": { desc: "Assessment of letter name recognition for additional consonants (v, z, f, s, g).", ex: "Identifying v, z, f, s, g by name" },
  "Letter Sound Match (Dictation Review)": { desc: "Assessment of matching spoken letter sounds to written letters for primary consonants.", ex: "Matching /p/, /k/, /b/, /t/, /d/ to correct letters" },
  "Letter Formation (Dictation Review)": { desc: "Assessment of correctly forming primary consonant letters when dictated.", ex: "Writing p, k, b, t, d from dictation" },
  "Letter Sound Match 2 (Dictation Review)": { desc: "Assessment of matching spoken letter sounds to written letters for additional consonants.", ex: "Matching /v/, /z/, /f/, /s/, /g/ to correct letters" },
  "Letter Formation 2 (Dictation Review)": { desc: "Assessment of correctly forming additional consonant letters when dictated.", ex: "Writing v, z, f, s, g from dictation" }
};

// --- DATA SOURCE ---
const STUDENTS_DATA = [{"id":3,"name":"Jewel Richardson","teacher":"Liebling","grade":"1","tier":"Tier 2","levels":{"SOUNDS SENSIBLE":{"pre":60,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":4,"name":"Hendry Reyes","teacher":"Liebling","grade":"1","tier":"Tier 2","levels":{"SOUNDS SENSIBLE":{"pre":67,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":5,"name":"Braylen Thompson","teacher":"Liebling","grade":"1","tier":"Tier 2","levels":{"SOUNDS SENSIBLE":{"pre":62,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":6,"name":"Inaidia Zakers","teacher":"Liebling","grade":"1","tier":"Tier 2","levels":{"SOUNDS SENSIBLE":{"pre":58,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":92},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":7,"name":"Londyn Knotts","teacher":"Djamila","grade":"1","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":33,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0}]}}},{"id":8,"name":"Valerie Rodriguez","teacher":"Djamila","grade":"1","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":50,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0}]}}},{"id":9,"name":"Ariella Diowarrasa","teacher":"Djamila","grade":"1","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":37,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0}]}}},{"id":10,"name":"Ahsha Watkins","teacher":"Djamila","grade":"1","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":57,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0}]}}},{"id":11,"name":"Carlos Batista- Tejada","teacher":"Fridell","grade":"2","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":47,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":83},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":12,"name":"Nila Rodriguez","teacher":"Fridell","grade":"2","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":60,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":92},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":13,"name":"Yaelin Payero","teacher":"Fridell","grade":"2","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":47,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":67},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":14,"name":"Aya Abdelbar","teacher":"Fridell","grade":"2","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":52,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":15,"name":"Zeus Estevez","teacher":"Fridell","grade":"2","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":67,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":16,"name":"Bryson Williams","teacher":"Pasterczyk","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":84,"post":0,"skills":[{"name":"short a","score":95},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":17,"name":"Samantha Romano","teacher":"Pasterczyk","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":81,"post":0,"skills":[{"name":"short a","score":85},{"name":"short i","score":95},{"name":"short o","score":100},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":18,"name":"Kyrie Campbell","teacher":"Pasterczyk","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":71,"post":0,"skills":[{"name":"short a","score":100},{"name":"short i","score":0},{"name":"short o","score":95},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":19,"name":"Layla Ward","teacher":"Pasterczyk","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":58,"post":0,"skills":[{"name":"short a","score":85},{"name":"short i","score":80},{"name":"short o","score":90},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":20,"name":"Lina Musaed (ENL)*","teacher":"Yu","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":75,"post":0,"skills":[{"name":"short a","score":95},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":21,"name":"Layla Hadwan (ENL)*","teacher":"Yu","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":0,"post":0,"skills":[{"name":"short a","score":95},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":22,"name":"Makhtar Gaye (ENL)*","teacher":"Yu","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":66,"post":0,"skills":[{"name":"short a","score":90},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":23,"name":"Eman Alshaary","teacher":"Yu","grade":"2","tier":"Tier 3","levels":{"LEVEL 1":{"pre":68,"post":0,"skills":[{"name":"short a","score":95},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":24,"name":"Liam Martinez","teacher":"Patino","grade":"3","tier":"Tier 3","levels":{"LEVEL 1":{"pre":74,"post":0,"skills":[{"name":"short a","score":95},{"name":"short i","score":95},{"name":"short o","score":100},{"name":"short u","score":100},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":25,"name":"Thalia Langley","teacher":"Patino","grade":"3","tier":"Tier 3","levels":{"LEVEL 1":{"pre":57,"post":0,"skills":[{"name":"short a","score":100},{"name":"short i","score":95},{"name":"short o","score":95},{"name":"short u","score":100},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":26,"name":"Somoud Hadwan","teacher":"Patino","grade":"3","tier":"Tier 3","levels":{"LEVEL 1":{"pre":69,"post":0,"skills":[{"name":"short a","score":100},{"name":"short i","score":100},{"name":"short o","score":95},{"name":"short u","score":95},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":27,"name":"Carmelo Alvarez","teacher":"Patino","grade":"3","tier":"Tier 3","levels":{"LEVEL 1":{"pre":43,"post":0,"skills":[{"name":"short a","score":90},{"name":"short i","score":90},{"name":"short o","score":80},{"name":"short u","score":95},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":28,"name":"Shayla Morgan","teacher":"Patino","grade":"3","tier":"Tier 3","levels":{"LEVEL 1":{"pre":37,"post":0,"skills":[{"name":"short a","score":70},{"name":"short i","score":60},{"name":"short o","score":20},{"name":"short u","score":60},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":29,"name":"Hildany Villar-Rodriguez","teacher":"Borba","grade":"3","tier":"Tier 2","levels":{"LEVEL 2":{"pre":66,"post":0,"skills":[{"name":"ff,ll,ss","score":100},{"name":"al","score":100},{"name":"wa","score":85},{"name":"qu","score":95},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":30,"name":"Milagro Martinez","teacher":"Rodriguez","grade":"3","tier":"Tier 2","levels":{"LEVEL 3":{"pre":76,"post":0,"skills":[{"name":"open syllables (so,he,fly)","score":100},{"name":"exceptions (ild,old,ind,ost,oll)","score":100},{"name":"ay","score":95},{"name":"#NAME?","score":85},{"name":"suffixes -s,-es,-ing,-er,-est,-en,-ish, -ly,-y,-ful,-ness, -less","score":90},{"name":"twin-consonant syllable division","score":0},{"name":"non-twin- consonant syllable division","score":0},{"name":"ou","score":0},{"name":"prefix a-","score":0}]}}},{"id":31,"name":"Brielle Williams","teacher":"Cooper","grade":"3","tier":"Tier 2","levels":{"LEVEL 2":{"pre":13,"post":0,"skills":[{"name":"ff,ll,ss","score":60},{"name":"al","score":80},{"name":"wa","score":70},{"name":"qu","score":80},{"name":"ck","score":0},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":32,"name":"Gabrielle Mathias","teacher":"Cooper","grade":"3","tier":"Tier 2","levels":{"LEVEL 2":{"pre":67,"post":0,"skills":[{"name":"ff,ll,ss","score":90},{"name":"al","score":80},{"name":"wa","score":85},{"name":"qu","score":95},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":33,"name":"Austin Jimenez","teacher":"Cooper","grade":"3","tier":"Tier 2","levels":{"LEVEL 2":{"pre":82,"post":0,"skills":[{"name":"ff,ll,ss","score":95},{"name":"al","score":100},{"name":"wa","score":100},{"name":"qu","score":95},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":34,"name":"Julius Henry","teacher":"Cooper","grade":"3","tier":"Tier 2","levels":{"LEVEL 2":{"pre":82,"post":0,"skills":[{"name":"ff,ll,ss","score":90},{"name":"al","score":90},{"name":"wa","score":85},{"name":"qu","score":85},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":35,"name":"Abdoul Diarra","teacher":"Jones","grade":"3","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":23,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":80},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":36,"name":"Endj Salvador","teacher":"Jones","grade":"4","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":23,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":37,"name":"Emily Santos","teacher":"Jones","grade":"4","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":30,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":38,"name":"Aseel Abdelbar (ENL)","teacher":"Heathwood","grade":"4","tier":"Tier 3","levels":{"LEVEL 1":{"pre":23,"post":0,"skills":[{"name":"short a","score":0},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":39,"name":"Jaron Livingston Jr.","teacher":"Heathwood","grade":"4","tier":"Tier 3","levels":{"LEVEL 1":{"pre":66,"post":0,"skills":[{"name":"short a","score":0},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":40,"name":"Ilary Martinez","teacher":"Heathwood","grade":"4","tier":"Tier 3","levels":{"LEVEL 1":{"pre":59,"post":0,"skills":[{"name":"short a","score":0},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}},{"id":41,"name":"Jory Shaker","teacher":"Rodriguez","grade":"4","tier":"Tier 2","levels":{"LEVEL 3":{"pre":73,"post":0,"skills":[{"name":"open syllables (so,he,fly)","score":100},{"name":"exceptions (ild,old,ind,ost,oll)","score":95},{"name":"ay","score":100},{"name":"#NAME?","score":80},{"name":"suffixes -s,-es,-ing,-er,-est,-en,-ish, -ly,-y,-ful,-ness, -less","score":90},{"name":"twin-consonant syllable division","score":0},{"name":"non-twin- consonant syllable division","score":0},{"name":"ou","score":0},{"name":"prefix a-","score":0}]}}},{"id":42,"name":"Jace Bullock","teacher":"Borba","grade":"4","tier":"Tier 3","levels":{"LEVEL 2":{"pre":71,"post":0,"skills":[{"name":"ff,ll,ss","score":95},{"name":"al","score":100},{"name":"wa","score":90},{"name":"qu","score":70},{"name":"ck","score":0},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":43,"name":"Anuel Laboy","teacher":"Borba","grade":"4","tier":"Tier 2","levels":{"LEVEL 2":{"pre":66,"post":0,"skills":[{"name":"ff,ll,ss","score":95},{"name":"al","score":95},{"name":"wa","score":100},{"name":"qu","score":100},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":44,"name":"Keren Kisbedo","teacher":"Borba","grade":"5","tier":"Tier 2","levels":{"LEVEL 2":{"pre":83,"post":0,"skills":[{"name":"ff,ll,ss","score":100},{"name":"al","score":100},{"name":"wa","score":100},{"name":"qu","score":100},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":45,"name":"Thalia Fils-Aime","teacher":"Borba","grade":"5","tier":"Tier 2","levels":{"LEVEL 2":{"pre":27,"post":0,"skills":[{"name":"ff,ll,ss","score":95},{"name":"al","score":80},{"name":"wa","score":90},{"name":"qu","score":0},{"name":"ck","score":90},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":46,"name":"Ayvah Font Martin","teacher":"Borba","grade":"5","tier":"Tier 2","levels":{"LEVEL 2":{"pre":88,"post":0,"skills":[{"name":"ff,ll,ss","score":100},{"name":"al","score":0},{"name":"wa","score":0},{"name":"qu","score":90},{"name":"ck","score":0},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":47,"name":"Grendaly Marte-Vargas","teacher":"Jones","grade":"5","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":22,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":100},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":48,"name":"Emily Mora-Espinoza","teacher":"Jones","grade":"5","tier":"Tier 3","levels":{"SOUNDS SENSIBLE":{"pre":28,"post":0,"skills":[{"name":"Consonants","score":0},{"name":"Short a","score":0},{"name":"Letter Names (Phonogram Review)","score":100},{"name":"Letter Names 2 (Phonogram Review)","score":90},{"name":"Letter Sound Match (Dictation Review)","score":100},{"name":"Letter Formation (Dictation Review)","score":100},{"name":"Letter Sound Match 2 (Dictation Review)","score":100},{"name":"Letter Formation 2 (Dictation Review)","score":100}]}}},{"id":49,"name":"Tyriq Austin","teacher":"Cooper","grade":"5","tier":"Tier 2","levels":{"LEVEL 2":{"pre":30,"post":0,"skills":[{"name":"ff,ll,ss","score":70},{"name":"al","score":80},{"name":"wa","score":90},{"name":"qu","score":100},{"name":"ck","score":90},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":50,"name":"Emily Fabien","teacher":"Cooper","grade":"5","tier":"Tier 2","levels":{"LEVEL 2":{"pre":95,"post":0,"skills":[{"name":"ff,ll,ss","score":95},{"name":"al","score":100},{"name":"wa","score":100},{"name":"qu","score":100},{"name":"ck","score":100},{"name":"tch","score":0},{"name":"a-e,i-e,o-e,u-e,e-e","score":0},{"name":"Vowel-se","score":0}]}}},{"id":51,"name":"Mentor Laurent Jr.","teacher":"Rodriguez","grade":"5","tier":"Tier 2","levels":{"LEVEL 3":{"pre":66,"post":0,"skills":[{"name":"open syllables (so,he,fly)","score":100},{"name":"exceptions (ild,old,ind,ost,oll)","score":100},{"name":"ay","score":95},{"name":"#NAME?","score":85},{"name":"suffixes -s,-es,-ing,-er,-est,-en,-ish, -ly,-y,-ful,-ness, -less","score":85},{"name":"twin-consonant syllable division","score":0},{"name":"non-twin- consonant syllable division","score":0},{"name":"ou","score":0},{"name":"prefix a-","score":0}]}}},{"id":52,"name":"Tori Mitchell","teacher":"Rodriguez","grade":"5","tier":"Tier 2","levels":{"LEVEL 3":{"pre":87,"post":0,"skills":[{"name":"open syllables (so,he,fly)","score":100},{"name":"exceptions (ild,old,ind,ost,oll)","score":100},{"name":"ay","score":100},{"name":"#NAME?","score":90},{"name":"suffixes -s,-es,-ing,-er,-est,-en,-ish, -ly,-y,-ful,-ness, -less","score":90},{"name":"twin-consonant syllable division","score":0},{"name":"non-twin- consonant syllable division","score":0},{"name":"ou","score":0},{"name":"prefix a-","score":0}]}}},{"id":53,"name":"Aelis Rivera","teacher":"Rodriguez","grade":"5","tier":"Tier 2","levels":{"LEVEL 3":{"pre":78,"post":0,"skills":[{"name":"open syllables (so,he,fly)","score":100},{"name":"exceptions (ild,old,ind,ost,oll)","score":95},{"name":"ay","score":100},{"name":"#NAME?","score":100},{"name":"suffixes -s,-es,-ing,-er,-est,-en,-ish, -ly,-y,-ful,-ness, -less","score":95},{"name":"twin-consonant syllable division","score":0},{"name":"non-twin- consonant syllable division","score":0},{"name":"ou","score":0},{"name":"prefix a-","score":0}]}}},{"id":54,"name":"Carlos Villoch Jr.","teacher":"Heathwood","grade":"5","tier":"Tier 3","levels":{"LEVEL 1":{"pre":67,"post":0,"skills":[{"name":"short a","score":0},{"name":"short i","score":0},{"name":"short o","score":0},{"name":"short u","score":0},{"name":"short e","score":0},{"name":"sh","score":0},{"name":"ch","score":0},{"name":"th","score":0},{"name":"wh","score":0},{"name":"ang,ing,ong,ung","score":0},{"name":"ank,ink,onk,unk","score":0},{"name":"close syllables","score":0}]}}}];

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTeacher, setFilterTeacher] = useState('All');
  const reportRef = useRef(null);

  // --- PRINT FUNCTION ---
  const handlePrint = () => {
    if (!selectedStudent || !reportRef.current) return;

    const printContent = reportRef.current.innerHTML;
    const printWindow = window.open('', '_blank');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Progress Report - ${selectedStudent.name}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @media print {
            body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .page-break { page-break-before: always; }
          }
          body { font-family: system-ui, -apple-system, sans-serif; padding: 20px; background: white; }
        </style>
      </head>
      <body>
        <div class="max-w-4xl mx-auto">
          ${printContent}
        </div>
        <script>
          setTimeout(() => { window.print(); window.close(); }, 500);
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  // --- PRINT ALL REPORTS FUNCTION ---
  const handlePrintAll = () => {
    if (filteredStudents.length === 0) return;

    const printWindow = window.open('', '_blank');

    // Generate report HTML for each student
    const generateStudentReport = (student, isFirst) => {
      // Get glossary skills for this student
      const studentGlossarySkills = [];
      const skillSet = new Set();
      Object.values(student.levels).forEach(level => {
        level.skills.forEach(skill => skillSet.add(skill.name));
      });
      Array.from(skillSet).sort().forEach(skillName => {
        if (SKILL_INFO[skillName]) {
          studentGlossarySkills.push({ name: skillName, info: SKILL_INFO[skillName] });
        }
      });

      return `
        <div class="${isFirst ? '' : 'page-break'}">
          <!-- Header -->
          <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60 mb-8 relative overflow-hidden">
            <div class="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <div class="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Student Profile
                </div>
                <h1 class="text-4xl font-black text-slate-900 tracking-tight mb-2">${student.name}</h1>
                <div class="flex flex-wrap gap-3">
                  <span class="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase rounded-full border border-slate-200">
                    Grade ${student.grade || '?'}
                  </span>
                  <span class="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase rounded-full border border-slate-200">
                    ${student.tier || 'No Tier'}
                  </span>
                  <span class="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase rounded-full border border-blue-100">
                    Teacher: ${student.teacher}
                  </span>
                </div>
              </div>

              <div class="flex items-center gap-4">
                <div class="text-right">
                  <div class="text-sm font-medium text-slate-500">Active Levels</div>
                  <div class="text-2xl font-bold text-slate-800">${Object.keys(student.levels).length}</div>
                </div>
                <div class="w-px h-10 bg-slate-200"></div>
                <div class="text-right">
                  <div class="text-sm font-medium text-slate-500">Total Skills</div>
                  <div class="text-2xl font-bold text-slate-800">
                    ${Object.values(student.levels).reduce((acc, lvl) => acc + lvl.skills.length, 0)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- About This Progress Report Section -->
          <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60 mb-8">
            <h3 class="text-xl font-bold text-slate-800 mb-6">About This Progress Report</h3>

            <div class="space-y-6">
              <div>
                <h4 class="font-bold text-slate-700 mb-2">Program Overview</h4>
                <p class="text-sm text-slate-600 leading-relaxed">
                  Your child participates in <strong>S.P.I.R.E.</strong> (Specialized Program Individualizing Reading Excellence), an intensive, multisensory reading intervention. This research-based program follows the "Science of Reading" to build strong literacy foundations. Instruction is explicit and systematic, teaching skills in a specific order from simple to complex. Our sessions follow a 10-step lesson plan targeting phonological awareness, phonics, fluency, vocabulary, and comprehension.
                </p>
              </div>

              <div>
                <h4 class="font-bold text-slate-700 mb-2">Assessment Measures</h4>
                <p class="text-sm text-slate-600 leading-relaxed mb-3">
                  This report tracks mastery of specific reading concepts through two methods:
                </p>
                <ol class="list-decimal list-inside text-sm text-slate-600 space-y-2 ml-2">
                  <li><strong>Pre- and Post-Tests:</strong> Comprehensive assessments measuring growth over time across multiple skills.</li>
                  <li><strong>Skill Concept Assessments:</strong> Frequent checks after teaching specific concepts (like a vowel sound) to ensure mastery before advancing.</li>
                </ol>
              </div>

              <div>
                <h4 class="font-bold text-slate-700 mb-2">Performance Benchmarks</h4>
                <p class="text-sm text-slate-600 leading-relaxed mb-3">
                  The "Average of Skill Concept Assessments" indicates current mastery levels for taught concepts.
                </p>
                <div class="space-y-2 ml-2">
                  <div class="flex items-start gap-2">
                    <span class="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">80-100%</span>
                    <span class="text-sm text-slate-600"><strong>Meeting Expectations</strong> (Demonstrates strong understanding; can apply concepts independently)</span>
                  </div>
                  <div class="flex items-start gap-2">
                    <span class="inline-block px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded">60-79%</span>
                    <span class="text-sm text-slate-600"><strong>Partially Meeting Expectations</strong> (Developing understanding; needs additional practice to apply concepts consistently)</span>
                  </div>
                  <div class="flex items-start gap-2">
                    <span class="inline-block px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded">0-59%</span>
                    <span class="text-sm text-slate-600"><strong>Not Meeting Expectations</strong> (Has not yet demonstrated mastery; requires continued intensive intervention)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Level Cards -->
          <div class="space-y-8 mb-12">
            ${Object.entries(student.levels).map(([levelName, levelData]) => `
              <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                <!-- Card Header -->
                <div class="bg-slate-50/50 border-b border-slate-200 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div class="flex items-center gap-3">
                    <div class="p-2 bg-white rounded-lg border border-slate-200 shadow-sm text-blue-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                    </div>
                    <h3 class="text-xl font-bold text-slate-800">${levelName}</h3>
                  </div>

                  <!-- Pre/Post Scores -->
                  <div class="flex gap-4 w-full sm:w-auto">
                    <div class="flex-1 sm:flex-none flex flex-col items-center bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
                      <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Pre-Test</span>
                      <div class="text-xl font-black ${levelData.pre > 0 ? 'text-slate-800' : 'text-slate-300'}">
                        ${levelData.pre > 0 ? `${levelData.pre}%` : '—'}
                      </div>
                    </div>
                    <div class="flex-1 sm:flex-none flex flex-col items-center bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
                      <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Post-Test</span>
                      <div class="text-xl font-black ${levelData.post > 0 ? 'text-emerald-600' : 'text-slate-300'}">
                        ${levelData.post > 0 ? `${levelData.post}%` : '—'}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Skills Grid -->
                <div class="p-6">
                  <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Skill Mastery Checklist</h4>
                  ${levelData.skills.length === 0 ? `
                    <div class="text-sm text-slate-400 italic">No specific skills recorded for this level.</div>
                  ` : `
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      ${levelData.skills.map((skill) => {
                        const isMastered = skill.score >= 80;
                        const isInProgress = skill.score > 0 && skill.score < 80;

                        return `
                          <div
                            class="flex items-center justify-between p-3 rounded-lg border transition-all ${
                              isMastered
                                ? 'bg-emerald-50/50 border-emerald-100'
                                : isInProgress
                                  ? 'bg-orange-50/50 border-orange-100'
                                  : 'bg-white border-slate-100'
                            }"
                          >
                            <div class="flex items-center gap-3 overflow-hidden">
                              ${isMastered ? `
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="rgb(209, 250, 229)" stroke="rgb(34, 197, 94)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                              ` : isInProgress ? `
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(251, 146, 60)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                              ` : `
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgb(226, 232, 240)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0"><circle cx="12" cy="12" r="10"/></svg>
                              `}
                              <span class="text-sm font-medium truncate ${
                                isMastered ? 'text-emerald-900' : isInProgress ? 'text-orange-900' : 'text-slate-500'
                              }">
                                ${skill.name}
                              </span>
                            </div>

                            ${skill.score > 0 ? `
                              <span class="text-xs font-bold px-2 py-0.5 rounded-full ${
                                isMastered ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                              }">
                                ${skill.score}%
                              </span>
                            ` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  `}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Glossary Section -->
          ${studentGlossarySkills.length > 0 ? `
            <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 mb-12">
              <div class="flex items-center gap-3 mb-6">
                <div class="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                </div>
                <h3 class="text-xl font-bold text-slate-800">Skill Explanations & Examples</h3>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${studentGlossarySkills.map((item) => `
                  <div class="p-4 rounded-xl bg-slate-50/80 border border-slate-100">
                    <h4 class="font-bold text-slate-800 mb-1">${item.name}</h4>
                    <p class="text-sm text-slate-600 mb-2 leading-relaxed">${item.info.desc}</p>
                    <div class="text-xs font-medium text-slate-500">
                      <span class="text-blue-500 uppercase tracking-wide mr-1.5 font-bold">Ex:</span>
                      ${item.info.ex}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    };

    const allReportsHTML = filteredStudents.map((student, idx) =>
      generateStudentReport(student, idx === 0)
    ).join('');

    const filterLabel = filterTeacher === 'All' ? 'All Students' : `Teacher: ${filterTeacher}`;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Progress Reports - ${filterLabel}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @media print {
            body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .page-break { page-break-before: always; }
          }
          body { font-family: system-ui, -apple-system, sans-serif; padding: 20px; background: white; }
        </style>
      </head>
      <body>
        <div class="max-w-4xl mx-auto">
          ${allReportsHTML}
        </div>
        <script>
          setTimeout(() => { window.print(); window.close(); }, 1000);
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  // --- AUTHENTICATION LOGIC ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple hardcoded password
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  // Derive unique teachers for filter
  const teachers = useMemo(() => {
    const list = [...new Set(STUDENTS_DATA.map(s => s.teacher))].filter(Boolean).sort();
    return ['All', ...list];
  }, []);

  // Helper to extract last name for sorting
  const getSortableName = (fullName) => {
    const clean = fullName
      .replace(/\s*\(.*?\)\*?$/, '') // Remove (ENL)*
      .replace(/\s+(Jr\.?|Sr\.?|I{2,3}|IV)$/i, '') // Remove suffixes
      .trim();
    
    const parts = clean.split(' ');
    return {
      last: parts[parts.length - 1].toLowerCase(),
      first: parts[0].toLowerCase()
    };
  };

  // Filter and Sort students
  const filteredStudents = useMemo(() => {
    const filtered = STUDENTS_DATA.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTeacher = filterTeacher === 'All' || s.teacher === filterTeacher;
      return matchSearch && matchTeacher;
    });

    return filtered.sort((a, b) => {
      const nameA = getSortableName(a.name);
      const nameB = getSortableName(b.name);

      if (nameA.last < nameB.last) return -1;
      if (nameA.last > nameB.last) return 1;
      
      // If last names match, sort by first name
      if (nameA.first < nameB.first) return -1;
      if (nameA.first > nameB.first) return 1;
      
      return 0;
    });
  }, [searchQuery, filterTeacher]);

  // Extract all unique skills for the selected student to display in the glossary
  const glossarySkills = useMemo(() => {
    if (!selectedStudent) return [];
    
    const skillSet = new Set();
    Object.values(selectedStudent.levels).forEach(level => {
      level.skills.forEach(skill => skillSet.add(skill.name));
    });
    
    return Array.from(skillSet).sort().map(skillName => ({
      name: skillName,
      info: SKILL_INFO[skillName] || null
    })).filter(item => item.info);
  }, [selectedStudent]);

  // --- RENDER LOGIN SCREEN IF NOT AUTHENTICATED ---
  if (!isAuthenticated) {
    return (
      <div className="flex h-screen bg-slate-100 items-center justify-center font-sans">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-blue-50 rounded-full mb-4">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">Intervention Dashboard</h1>
            <p className="text-slate-500 mt-2">Please enter the admin password to continue.</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Enter Password"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-md shadow-blue-200"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- RENDER DASHBOARD IF AUTHENTICATED ---
  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 flex flex-col bg-white border-r border-slate-200">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-200">
              <LayoutDashboard className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight text-slate-800">WIN Group</h1>
              <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">Progress Tracker</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find a student..." 
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-sm transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
              <Filter size={14} className="ml-2 text-slate-400" />
              <select 
                className="w-full p-1.5 bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer"
                value={filterTeacher}
                onChange={(e) => setFilterTeacher(e.target.value)}
              >
                {teachers.map(t => <option key={t} value={t}>{t === 'All' ? 'All Teachers' : t}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-slate-200">
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Students ({filteredStudents.length})
            </div>
            <button
              onClick={handlePrintAll}
              disabled={filteredStudents.length === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={`Print all ${filteredStudents.length} reports`}
            >
              <Files size={14} />
              Print All
            </button>
          </div>
          <div className="space-y-1">
            {filteredStudents.map(student => (
              <button
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${
                  selectedStudent?.id === student.id 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    selectedStudent?.id === student.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {student.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-sm leading-tight line-clamp-1">{student.name}</div>
                    <div className={`text-[10px] uppercase tracking-wide mt-0.5 ${
                      selectedStudent?.id === student.id ? 'text-blue-100' : 'text-slate-400'
                    }`}>
                      {student.grade ? `Gr ${student.grade}` : 'N/A'} • {student.teacher}
                    </div>
                  </div>
                </div>
                <ChevronRight size={14} className={`transition-opacity ${selectedStudent?.id === student.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-slate-50/50">
        {!selectedStudent ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="bg-white p-8 rounded-full shadow-sm mb-6 animate-in zoom-in duration-300">
              <GraduationCap size={64} className="text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Select a Student</h2>
            <p className="text-slate-500 max-w-sm">
              Choose a student from the sidebar to view their detailed progress report, mastery checklist, and assessment scores.
            </p>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto p-8 animate-in slide-in-from-right-4 duration-500">
            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mb-4">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
              >
                <Printer size={18} />
                <span className="text-sm font-medium">Print Report</span>
              </button>
            </div>

            {/* Report Content - This is what gets printed/exported */}
            <div ref={reportRef}>
            {/* Header */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">
                    <User size={14} /> Student Profile
                  </div>
                  <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">{selectedStudent.name}</h1>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase rounded-full border border-slate-200">
                      Grade {selectedStudent.grade || '?'}
                    </span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase rounded-full border border-slate-200">
                      {selectedStudent.tier || 'No Tier'}
                    </span>
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase rounded-full border border-blue-100">
                      Teacher: {selectedStudent.teacher}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-slate-500">Active Levels</div>
                    <div className="text-2xl font-bold text-slate-800">{Object.keys(selectedStudent.levels).length}</div>
                  </div>
                  <div className="w-px h-10 bg-slate-200"></div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-slate-500">Total Skills</div>
                    <div className="text-2xl font-bold text-slate-800">
                      {Object.values(selectedStudent.levels).reduce((acc, lvl) => acc + lvl.skills.length, 0)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About This Progress Report Section */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60 mb-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6">About This Progress Report</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-700 mb-2">Program Overview</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Your child participates in <strong>S.P.I.R.E.</strong> (Specialized Program Individualizing Reading Excellence), an intensive, multisensory reading intervention. This research-based program follows the "Science of Reading" to build strong literacy foundations. Instruction is explicit and systematic, teaching skills in a specific order from simple to complex. Our sessions follow a 10-step lesson plan targeting phonological awareness, phonics, fluency, vocabulary, and comprehension.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-700 mb-2">Assessment Measures</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    This report tracks mastery of specific reading concepts through two methods:
                  </p>
                  <ol className="list-decimal list-inside text-sm text-slate-600 space-y-2 ml-2">
                    <li><strong>Pre- and Post-Tests:</strong> Comprehensive assessments measuring growth over time across multiple skills.</li>
                    <li><strong>Skill Concept Assessments:</strong> Frequent checks after teaching specific concepts (like a vowel sound) to ensure mastery before advancing.</li>
                  </ol>
                </div>

                <div>
                  <h4 className="font-bold text-slate-700 mb-2">Performance Benchmarks</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    The "Average of Skill Concept Assessments" indicates current mastery levels for taught concepts.
                  </p>
                  <div className="space-y-2 ml-2">
                    <div className="flex items-start gap-2">
                      <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">80-100%</span>
                      <span className="text-sm text-slate-600"><strong>Meeting Expectations</strong> (Demonstrates strong understanding; can apply concepts independently)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="inline-block px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded">60-79%</span>
                      <span className="text-sm text-slate-600"><strong>Partially Meeting Expectations</strong> (Developing understanding; needs additional practice to apply concepts consistently)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="inline-block px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded">0-59%</span>
                      <span className="text-sm text-slate-600"><strong>Not Meeting Expectations</strong> (Has not yet demonstrated mastery; requires continued intensive intervention)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Level Cards */}
            <div className="space-y-8 mb-12">
              {Object.entries(selectedStudent.levels).map(([levelName, levelData]) => (
                <div key={levelName} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  
                  {/* Card Header */}
                  <div className="bg-slate-50/50 border-b border-slate-200 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm text-blue-600">
                        <BookOpen size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800">{levelName}</h3>
                    </div>

                    {/* Pre/Post Scores */}
                    <div className="flex gap-4 w-full sm:w-auto">
                      <div className="flex-1 sm:flex-none flex flex-col items-center bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Pre-Test</span>
                        <div className={`text-xl font-black ${levelData.pre > 0 ? 'text-slate-800' : 'text-slate-300'}`}>
                          {levelData.pre > 0 ? `${levelData.pre}%` : '—'}
                        </div>
                      </div>
                      <div className="flex-1 sm:flex-none flex flex-col items-center bg-white px-5 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Post-Test</span>
                        <div className={`text-xl font-black ${levelData.post > 0 ? 'text-emerald-600' : 'text-slate-300'}`}>
                          {levelData.post > 0 ? `${levelData.post}%` : '—'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="p-6">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Skill Mastery Checklist</h4>
                    {levelData.skills.length === 0 ? (
                      <div className="text-sm text-slate-400 italic">No specific skills recorded for this level.</div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {levelData.skills.map((skill, idx) => {
                          const isMastered = skill.score >= 80;
                          const isInProgress = skill.score > 0 && skill.score < 80;
                          
                          return (
                            <div 
                              key={idx} 
                              className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                                isMastered 
                                  ? 'bg-emerald-50/50 border-emerald-100' 
                                  : isInProgress 
                                    ? 'bg-orange-50/50 border-orange-100'
                                    : 'bg-white border-slate-100 hover:border-slate-200'
                              }`}
                            >
                              <div className="flex items-center gap-3 overflow-hidden">
                                {isMastered ? (
                                  <CheckCircle2 size={20} className="text-emerald-500 shrink-0 fill-emerald-100" />
                                ) : isInProgress ? (
                                  <AlertCircle className="text-orange-400 shrink-0" size={20} />
                                ) : (
                                  <Circle className="text-slate-200 shrink-0" size={20} />
                                )}
                                <span className={`text-sm font-medium truncate ${
                                  isMastered ? 'text-emerald-900' : isInProgress ? 'text-orange-900' : 'text-slate-500'
                                }`}>
                                  {skill.name}
                                </span>
                              </div>
                              
                              {/* Show Score if available */}
                              {skill.score > 0 && (
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                  isMastered ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                                }`}>
                                  {skill.score}%
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Glossary Section */}
            {glossarySkills.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Book size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Skill Explanations & Examples</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {glossarySkills.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-colors">
                      <h4 className="font-bold text-slate-800 mb-1">{item.name}</h4>
                      <p className="text-sm text-slate-600 mb-2 leading-relaxed">{item.info.desc}</p>
                      <div className="text-xs font-medium text-slate-500">
                        <span className="text-blue-500 uppercase tracking-wide mr-1.5 font-bold">Ex:</span>
                        {item.info.ex}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;