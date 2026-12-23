---
status: done
synopsis: When there is too much to check, keep records that show whether they have been changed and that someone looks at, so that mistakes can be found afterward.
---
# Keeping records {#sec-records}

You open a website and no warning appears in the address bar. That means the browser has checked a certificate for you. Certificates are issued by specialized organizations and state that this website really is the one it claims to be. The browser carries a list of many such organizations and accepts a certificate issued by any of them.

In the summer of 2011 someone broke into DigiNotar, a Dutch organization of this kind. From July 10 the intruder issued false certificates for their own use. In the end 531 were found, one of them covering all of Google's sites. Over the whole of August about 300,000 network addresses came across that false certificate, 95 percent of them in Iran [@foxit2012]. People thought they were logging in to their Google mail, and someone in between may have been reading.

DigiNotar itself had noticed on July 19. A routine comparison showed that the certificates issued did not match its business records. It revoked the false certificates it had found, had an outside company investigate, and then considered the matter under control. It neither made it public nor told the websites concerned. It had missed the one for Google. At the end of August a user in Iran wrote in a forum that the browser reported a problem with Google's certificate, and only then did it come out. On September 20 DigiNotar was declared bankrupt.

One detail matters here. The servers that issued the certificates all kept logs, but the logs were stored on those same servers, and the intruder had altered them too. The investigators therefore wrote that the absence of suspicious entries in the logs did not show that nothing had happened.

## Records that show whether they were changed

At the moment a certificate is issued, outsiders can hardly see whether it is genuine, and nobody could check them all. So settle for less. Let it happen, but make sure that it leaves a record, and that the record cannot be changed in secret.

The way to do this is not hard to understand. For each new entry, compute a check code from its content and from the check code of the entry before, and attach it. A check code is a short string of characters that becomes completely different if a single character of the content changes. In this way each check code depends on all the entries before it. If anyone changes an entry in the middle, every check code from there on changes. As long as someone else kept the last check code from before the change, one comparison reveals it.

```{figure}
//| figure: chain
//| label: fig-chain
//| fig-cap: The running record of a warehouse. The check code of each entry is computed from its content and the check code before it. Change one entry and see what happens to those after it.
```

People can still write something false, but they can no longer change it later in secret.

In 2013 several engineers at Google proposed a system of public registration based on the same idea [@rfc6962]. Every certificate that is issued gets entered in public logs. Entries can only be added, never changed, and anyone can look. A few years later the Chrome browser required all certificates issued after the end of April 2018 to be registered, and showed a warning for those that were not. False certificates can still be issued, but the owner of a website can now see who has issued certificates in its name. In 2015 Google itself discovered in the public logs that a large organization had issued a certificate for google.com that nobody had requested [@google2015symantec].

Such records also change the price of cheating. A false certificate might once have gone unnoticed forever. Now, for the major browsers to accept a certificate, it first has to be registered where everyone can see it. [@sec-trust] said that those who know the truth can be made to bear the consequences. Only with a record can you find out who should bear them.

## Does anyone look

For a record to be useful, someone also has to look at it.

Between February 2024 and August 2025 a certificate organization in Croatia issued twelve unauthorized certificates for the network address 1.1.1.1. It said they were for internal testing. The address belongs to a public service of the company Cloudflare that a great many people use. All twelve were registered in the public logs, and for about a year and a half nobody noticed. Mainly Microsoft's systems trusted this organization, and users of Chrome, Firefox, Apple devices or Android phones were not affected. Cloudflare runs such logs itself and offers customers a service that monitors them. It said afterward that its own system had raised no alarm for certificates of this kind, and that it normally produced so many alarms that they had not been filtered properly [@cloudflare2025].

The American credit bureau Equifax is a different case. It had a device for inspecting encrypted data going in and out. The device itself needed a valid certificate. That certificate had expired more than a year earlier, and nobody had replaced it. From then on the device let data pass as before and just stopped inspecting it, and nobody knew that it had stopped. In 2017 intruders stayed in the system for 76 days and took the data of more than a hundred million people. When someone finally installed a new certificate and the device went back to work, it saw suspicious traffic almost at once [@house2018equifax].

The 97 emails at Knight Capital in [@sec-loss] belong here as well.

Between having a record and having someone act on it there are, then, several steps. Ask in turn:

1. Who will look at this record? "Everyone can look" often means that nobody does.
2. How many entries are there each day? More alarms than anyone can read are about as good as none.
3. If the record stopped, how long would it take someone to notice? Silence may mean that nothing happened, or that the device is broken. One simple test is to plant a fake irregularity on purpose from time to time and see whether anyone reports it.
4. Does the person who sees something odd have the power to do anything about it?

## Learning from a mistake

Records have one more use: one mistake can help others avoid the same one. An industry that takes this very seriously is civil aviation.

On the night of July 1, 2002, a passenger plane and a cargo plane collided in the air over Überlingen in Germany. All 71 people on the two planes died. Both had a system for avoiding collisions, which coordinates between planes when danger is near and has one climb and the other descend. That night the system told the passenger plane to climb, while the controller on the ground told it to descend. The crew followed the controller, and the cargo plane was descending as the system had told it to.

The investigation found that the international rules on which of the two to follow were spread over several documents that did not agree. Three months after the accident the German investigators recommended that the collision avoidance system should always be followed [@bfu2004]. The next year the International Civil Aviation Organization changed its flight procedures to make this clear.

The investigators could tell what the crew had heard and whom they followed because there were recorders on board. Devices that record flight data had existed for some time. In the mid-1950s the Australian researcher David Warren proposed recording the sounds in the cockpit too, so that people could later know what the crew had said. His superiors showed no interest at first, and it took about ten years for such recorders to become compulsory.

Another rule matters just as much. An annex to the international convention on civil aviation states that the only purpose of an accident investigation is to prevent further accidents. Apportioning blame is no part of it, and the investigation must be kept separate from any proceedings that do [@icao13]. There is a very practical reason for this. If telling the truth gets people punished, they will not tell it, and the records will look good and be of no use.

Over the past half century the risk of dying on a commercial flight has roughly halved every ten years [@barnett2024]. Aircraft, engines, training and air traffic control all improved, and investigations cannot take all the credit. But once an accident has been explained and the explanation published, those who come later have a chance not to pay the same price again.

## What records cannot replace

Records come afterward. They did not help the people behind those 300,000 network addresses, and they could not bring back the 71 people at Überlingen. Where even one failure is too many, the loss has to be limited first, by the methods of [@sec-loss].

Records can also hurt people. If everything is recorded, people will go and talk where nothing is. What was recorded may be stolen, or used for purposes never mentioned at the start. What is recorded, how long it is kept and who may look have to be settled before it begins.

A used car has its records too: service receipts, inspection reports, insurance claims. Their worth depends on the two questions above. Can they be changed in secret? A handwritten service book is easy to rewrite. The copies held by the inspection station and the insurance company are much harder to change, so go and look at those, and do not rely only on what the seller shows you. Has anyone looked at them? Many buyers hold these papers in their hands and never put them in order of date to see whether the mileage rises all the way.

All the methods have now been covered: changing the question, sampling, asking others to judge, making someone bear the consequences, limiting the loss, and keeping records. Each has its gaps. The best example of what they can do together is science.
