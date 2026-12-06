# Reflective Journal

## Week 1
This week I chose my final project idea and built the first working version. I spent a lot of time deciding. At first I thought about a Christmas game, then music and orchestra ideas, then fantasy movies. I looked at ideas like a conductor game, a tuning game and a Fantasia-style world. What I realised is that I wanted something more atmospheric and artistic than a game with a score. I decided on a dream generator: every click creates a new random dream made of a place, a strange object and a feeling.

The design idea is that a few simple pieces of data can create many different moods. Each dream picks one location (above the clouds, an enchanted forest, deep beneath the ocean), one object (a flying whale, a golden door, a mysterious mirror) and one feeling (wonder, mystery, fear and others). With 3 locations, 6 objects and 6 feelings there are 108 combinations, and I want each one to look and feel different. Nothing will be a premade image. Everything is drawn with p5.js shapes, like the reindeer in my arrays prototype.

The biggest technical part so far was the JSON file. My first version only stored names and color words like “lightPink”. I changed it so each location, object and feeling is its own object with extra information. A location has a type and a background color as numbers. An object has a shape name. A feeling has a tint color and a number of sparkles. This was a good lesson in how data and code work together. The code does not hard-code anything about the whale or the forest. It reads the name from the JSON and decides what to draw. If I want a new dream element, I mostly edit the JSON.

I used the async and await style we learned in class: an async preload() that loads the JSON, and an async setup() that waits for it before generating the first dream. That means the data is ready before draw() runs, so I didn’t need extra checks for missing data.

I ran into several bugs. First, the program crashed because draw() called functions I hadn’t written yet, like drawLocation() and drawObject(). Building step by step fixed that: I commented those calls out and turned each one back on once its function existed. Second, nothing showed up even after I added the clouds. The problem was in generateDream(). I created the decor and sparks arrays, but I never put them into the currentDream object, so drawLocation() tried to loop over something that did not exist. I also picked the feeling twice, which would have made the sparkle count not match the feeling. That helped me understand that creating a variable does not mean the rest of the program can see it. It has to be stored somewhere the other functions can reach.

Something I found interesting is that the clouds, trees and bubbles are all the same array of random positions, drawn differently depending on the location. It reminds me of my snowflake array, where one array of objects produced a whole effect.

What I find difficult is the long chain of else if statements and the brackets. One misplaced bracket breaks the whole file, and the error messages are hard to read at first. Using the console helped a lot.

Right now, the background color changes and clouds appear in the pink dreams. Next I want to finish the forest and ocean scenes, draw the six objects, add the feeling tint and sparkles, and then the text description. I’d also like to add small touches like movement.

I hope someone playing it will feel curious and calm, and want to keep clicking to see what the next dream is.


![Website Preview](assets/images/finalWeek1.png)

## Week 2
This week I worked on drawing the objects and adding a permanent magical door to the scene. Last week the program could already pick a location, an object and a feeling from the JSON file. This week I made the objects actually appear on the canvas.

I decided to draw every object with basic shapes only: ellipse, rect, triangle, arc and line. The whale is a big ellipse body with a smaller ellipse toward the tail, two triangles for the tail, a lighter belly made with arc, a flipper and a small water spout. I also drew a grandfather clock, a full moon with dark craters, a butterfly, and an old mirror inspired by the Mirror of Erised from Harry Potter.

I replaced the stairs with the moon. A door and stairs both suggest "going somewhere", so they competed with each other. I also wanted a key, but I decided to keep it for later, because I plan to make it hide on the screen so the user has to find it and drag it onto the door to unlock it. That is not built yet.

The door is in its own drawDoor() function, outside drawObject(), so it is always on screen. It is purple with a glowing star and sparkles that pulse using sin(frameCount). I made it bigger and centered, with translate() and scale().

The mirror was the most interesting part. I wanted two tall mirrors, one on each side of the door, but only when the object is a mirror. I remembered that I don't have to write the code twice. I wrote one function, drawMirror(x, y, s), with the position and size as parameters, and I call it twice. I also changed the mirror from an oval to an old one with a dark gold frame.

I ran into a few bugs. My first whale didn't show because I used translate() twice, once in draw() and once inside the object, and the two added up and pushed it off the canvas. And my side mirrors didn't float like the other objects, because I had drawn them outside the translate() in draw(). I fixed that by calling them from inside drawObject().

What I find difficult is keeping track of where the origin is after each translate(). Using push() and pop() helps, but I still have to think carefully about which coordinates I'm using.

Next, I want to build the hidden key.

![Website Preview](assets/images/finalWeek2.png)

## Week 3
This week I changed the project's direction. Last week the dream had a place, an object and a feeling. This week I tried to make the feelings visible, and I ended up removing them and building a more complexe scene instead.

I started by coding the feelings. I added a type to each one in the JSON, like the shape I use for objects, and wrote a function with a different effect for each feeling: golden sparkles for wonder, fog for mystery, falling dust for nostalgia, and so on. It worked, but I thought it was ugly. It covered the scenes I had drawn and didn't feel magical. I decided to remove the feelings completely. That meant cleaning up generateDream() and the project description, since the sparkles and tint were no longer used. It was a good reminder that a feature that works isn't always a feature that belongs in the project.

Instead, I added small objects around the big one. The main object is still the whale, clock, moon, butterfly or mirror, but each dream now also gets a group of smaller magical objects, picked from objects2 in the JSON: lanterns, feathers, crystals and teacups that float in the air. I then added objects3 for objects on the ground. That list has mushrooms, glowing flowers and candles. All of them are still drawn with basic shapes only.

My first version placed the copies randomly with a loop, but they ended up in the wrong spots (random spots). The mushrooms floated in the forest and the lanterns were spread over the whole screen. I realised that I wanted control over the composition, so I switched to the same approach as my mirrors. Each object is a function with x, y and s parameters, and I write one call per copy. The JSON only says which category is chosen, and the code decides where things go. I like that division, because I can add more copies by adding one line, and I can add a new object by adding one entry and one function.

I also ran into several bugs. The program crashed because feeling was never declared in generateDream(). I had also picked object2 twice, so the drawing and the stored data didn't match. Later I deleted the feelings from my JSON but the code still read them, which would have crashed it again. Most of these happened because I changed one part of the code and forgot another part that depended on it.

Outside the canvas, I styled the page with CSS (a drifting purple background, stars and a glowing frame) and made a presentation for the final presentation.

What I find difficult is keeping the JSON and the code in sync. The names and shapes have to match exactly, and one typo means nothing is drawn.

Next I want to build the hidden key that the user has to find and drag onto the door.

![Website Preview](assets/images/finalWeek3.png)

## Week 4
This week I added the hidden key and turned the project into a small game. Until now every click made a new dream. Now the door is the way into the next dream, and the player has to find the key to open it. I also renamed the project The Dreamkeeper's Door, because the door became the center of the experience.

The key is hidden at a random position in every dream, and it only shows up when the mouse gets close to it. In the code this is one dist() check between the mouse and the key. Once the player grabs the key, a variable called "found" stays true, so it doesn't disappear if the mouse moves away. While the mouse is held down the key follows it, and when it's released close to the door knob, the door opens. I wanted the player to explore the scene with the mouse instead of just clicking, so they notice all the objects I drew.

The door opening was the part I thought would be hard. The trick is to move to the left edge of the door, shrink it with scale(1 - doorOpen, 1), and move back, so the door narrows like it's swinging on a hinge, while all my original coordinates stay the same. A "doorOpen" variable goes from 0 to 1 a little more every frame, and when it reaches 1 the program calls "generateDream()" and resets the door. 

The biggest bug of the week was that only the door appeared after I added this part. I had added a push() in drawDoor() without a matching pop(), so the translate(1000, 760) and the scale(1.2) were never undone. Everything drawn afterwards, including the objects and the key, ended up far off the canvas. It was hard to find, because the mistake was in the door but the problem showed up in everything else. It was a good reminder that every push() needs its own pop(), and that a missing one can break things in a completely different part of the code.

I also rewrote all the comments in my script so that every variable and function explains what it does. I added a description of the whole project at the top, and a short description for each drawing function. It was useful to go back through everything I wrote and describe it plainly, because it showed me how the program is organized, the data comes from the JSON, "generateDream()" picks the pieces, "draw()" layers them from back to front, and each object has its own function.

Finally, I worked on the page around the canvas. The decorative font was joining the "oo" in "Door" and distorting the "Th", because of ligatures, so I turned them off in the CSS. On small screens the title was displayed in two lines and looked off-center, so I added "text-align: center" to "h1" and "h2" in my css. I also learned that letter-spacing adds space after the last letter too, which pushes the text slightly to the left, so I balanced it with a matching padding-left. These are small details, but they change how polished the project feels when someone opens it.

What I find difficult is knowing when to stop adding things. Every time something works, I think of another idea, but the simple versions were the ones that worked best. Next I want to test the whole game on a smaller screen and make sure the key and the door still work well there.

![Website Preview](assets/images/finalWeek4.png)