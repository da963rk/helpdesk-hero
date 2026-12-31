# Helpdesk Hero

[Deutsch](#deutsch) · [English](#english) · [العربية](#العربية)

---

## Deutsch

Helpdesk Hero ist ein Lernspiel für arabischsprachige Menschen, die sich in Deutschland auf eine Ausbildung als Fachinformatiker oder Fachinformatikerin vorbereiten, besonders in der Fachrichtung Systemintegration.

Das Spiel verbindet drei Dinge, die in der Vorbereitung oft getrennt geübt werden: IT-Grundlagen, Fachdeutsch für den Support-Alltag und technische Begriffe auf Englisch. Erklärungen gibt es auf Arabisch.

### Was im Spiel enthalten ist

- **Fragenbank mit 160 Aufgaben:** Helpdesk-Tickets, IT-Grundlagen, Fachdeutsch, technisches Englisch sowie Logik und Mathematik. Jede Aufgabe hat eine Erklärung auf Arabisch.
- **Story-Modus, zwei Wochen:** Man arbeitet in einer fiktiven Firma mit mehreren Abteilungen und wiederkehrenden Figuren. Entscheidungen haben Folgen für Ruf, Zeit und Budget. Fehler können an späteren Tagen als Folgetickets zurückkommen. In Woche 2 kommen unter anderem VPN, MFA, DNS, DHCP, Druckerprobleme, Backup, CEO-Fraud und WLAN vor.
- **Mini-Spiele:** Terminal mit echten Windows- und Linux-Befehlen, Phishing-Inbox, Netzwerkraum mit Fehlersuche im Netzplan und PC-Aufbau.
- **Terminal-Training:** Eine sichere, simulierte Umgebung mit Dateisystem, Diensten und Netzwerk. Man tippt Befehle selbst ein. Geprüft wird der Zustand des Systems, nicht ein exakt vorgegebener Text, deshalb sind auch andere richtige Wege möglich. Fünf Stufen mit je vier Aufgaben, von Grundlagen bis zu Windows-Befehlen.
- **Glossar mit 388 Begriffen** auf Deutsch, Englisch und Arabisch, durchsuchbar.
- **Wiederholungssystem:** Falsche Antworten kommen nach kurzer Zeit zurück. Richtige Antworten verlängern den Abstand Schritt für Schritt.
- **Fortschritt:** XP, Tagesziel, Serie und Auswertung pro Kategorie.

### Sprache wählen

Oben im Spiel gibt es immer eine sichtbare Sprachauswahl: **Deutsch / English / العربية**. Damit wechselt die ganze Oberfläche in die gewählte Sprache, auf Arabisch auch mit Rechts-nach-links-Layout. Die Auswahl wird gespeichert und bleibt nach dem Neuladen erhalten. Die Lerninhalte passen sich an: Erklärungen erscheinen zuerst in der gewählten Sprache, die arabischen Erklärungen bleiben in jeder Sprache verfügbar. So kann man in der Sprache lernen, die man gerade üben möchte, und bei Bedarf auf Arabisch zurückgreifen.

### Aussprache

Dieses Repository enthält keine Audiodateien. Die Aufnahmen der Originalversion wurden über einen inoffiziellen Endpunkt erzeugt und werden aus Lizenzgründen nicht mitveröffentlicht. Stattdessen nutzt diese Version die Sprachausgabe des Geräts (`speechSynthesis` im Browser), wenn eine passende deutsche oder englische Stimme vorhanden ist.

### Starten

Es ist kein Build-Schritt nötig. Einfach einen kleinen Webserver im Projektordner starten, zum Beispiel:

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` im Browser öffnen. Die Datei `index.html` direkt zu öffnen funktioniert nur eingeschränkt, weil der Browser dann keine JSON-Daten laden darf.

### Entstehung und Autorenschaft

Idee, Richtung und Tests stammen von **Kenan Alessa**. Er hat das Spiel für seine eigene Vorbereitung auf IT-Auswahltests und zum Üben von Deutsch, Englisch und IT vorgeschlagen, jede Version selbst gespielt und konkrete Änderungen gefordert, zum Beispiel mehr Story-Dialoge, neue Probleme und praktisches Terminal-Training.

Die technische Umsetzung entstand mit Unterstützung von KI (Muse, Assistentin „Nori“). Das steht hier offen, weil das Projekt nicht als handgeschriebener Code von Kenan dargestellt werden soll. Sein Anteil ist Konzept, Produktentscheidungen, Inhaltstests und die Rückmeldungen aus dem eigenen Lernen.

### Lizenz

Dieses Repository steht unter der MIT-Lizenz (siehe LICENSE).

---

## English

Helpdesk Hero is a learning game for Arabic speakers in Germany who are preparing for an IT apprenticeship (Ausbildung as Fachinformatiker), especially in system integration.

It combines three things that are usually practised separately: IT basics, professional German for everyday support work, and technical English terms. Explanations are in Arabic.

### What is in the game

- **Question bank with 160 items:** helpdesk tickets, IT basics, professional German, technical English, and logic/maths. Every item has an explanation in Arabic.
- **Story mode, two weeks:** You work at a fictional company with several departments and recurring characters. Decisions affect reputation, time and budget. Mistakes can return on later days as follow-up tickets. Week 2 includes VPN, MFA, DNS, DHCP, printer problems, backup, CEO fraud and WLAN.
- **Mini-games:** Terminal with real Windows and Linux commands, Phishing Inbox, Network Room fault-finding on a network diagram, and PC Building.
- **Terminal Training:** A safe simulated environment with a filesystem, services and a network. You type the commands yourself. The game checks the resulting system state, not one exact text, so other correct solutions count too. Five levels with four tasks each, from basics to Windows commands.
- **Glossary with 388 terms** in German, English and Arabic, searchable.
- **Spaced repetition:** Wrong answers return after a short time. Correct answers extend the interval step by step.
- **Progress:** XP, daily goal, streak and per-category results.

### Choosing your language

At the top of the game there is always a visible language selector: **Deutsch / English / العربية**. It switches the whole interface into the chosen language, including a right-to-left layout for Arabic. Your choice is saved and stays after reloading. The learning content adapts: explanations appear in the chosen language first, and the Arabic explanations remain available in every language. That way you can learn in the language you want to practise and fall back to Arabic when needed.

### Pronunciation

This repository contains no audio files. The recordings in the original version were generated through an unofficial endpoint and are not republished here for licensing reasons. Instead, this version uses the device's speech output (`speechSynthesis` in the browser) when a suitable German or English voice is available.

### Running it

No build step is needed. Start a small web server in the project folder, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Opening `index.html` directly works only in a limited way, because the browser then blocks loading JSON data.

### Origin and authorship

The idea, direction and testing come from **Kenan Alessa**. He proposed the game for his own preparation for IT company tests and for practising German, English and IT, played every version himself, and asked for specific changes, such as more story dialogue, new problems and practical terminal training.

The technical implementation was built with AI assistance (Muse, assistant “Nori”). This is stated openly because the project should not be presented as code Kenan wrote by hand. His part is the concept, product decisions, content testing and feedback from his own learning.

### Licence

This repository is licensed under the MIT License (see LICENSE).

---

## العربية

Helpdesk Hero لعبة تعليمية للناطقين بالعربية في ألمانيا الذين يستعدون لتدريب مهني في تقنية المعلومات (Ausbildung Fachinformatiker)، وخصوصاً في اختصاص تكامل الأنظمة Systemintegration.

تجمع اللعبة ثلاثة أمور تُمارَس عادة بشكل منفصل: أساسيات تقنية المعلومات، والألمانية المهنية لعمل الدعم اليومي، والمصطلحات التقنية بالإنجليزية. والشروحات بالعربية.

### ما الذي تحتويه اللعبة

- **بنك أسئلة فيه 160 مهمة:** تذاكر دعم فني، أساسيات تقنية المعلومات، ألمانية مهنية، إنجليزية تقنية، ومنطق ورياضيات. لكل مهمة شرح بالعربية.
- **طور قصة من أسبوعين:** تعمل في شركة خيالية فيها عدة أقسام وشخصيات متكررة. قراراتك تؤثر على السمعة والوقت والميزانية، والأخطاء قد تعود في أيام لاحقة كتذاكر متابعة. الأسبوع الثاني يشمل VPN وMFA وDNS وDHCP ومشاكل الطابعات والنسخ الاحتياطي واحتيال CEO والواي فاي.
- **ألعاب مصغرة:** طرفية Terminal بأوامر Windows وLinux حقيقية، وبريد تصيّد Phishing-Inbox، وغرفة شبكات للبحث عن الأعطال في مخطط الشبكة، وتجميع حاسوب.
- **تدريب الطرفية Terminal-Training:** بيئة محاكاة آمنة فيها نظام ملفات وخدمات وشبكة. تكتب الأوامر بنفسك، واللعبة تتحقق من حالة النظام الناتجة وليس من نص واحد محدد، لذلك تُقبل الحلول الصحيحة الأخرى أيضاً. خمسة مستويات، في كل مستوى أربع مهام، من الأساسيات حتى أوامر Windows.
- **معجم فيه 388 مصطلحاً** بالألمانية والإنجليزية والعربية، قابل للبحث.
- **نظام تكرار متباعد:** الإجابات الخاطئة تعود بعد وقت قصير، والإجابات الصحيحة تطيل الفاصل خطوة بعد خطوة.
- **تقدم:** نقاط خبرة XP، وهدف يومي، وسلسلة أيام، ونتائج لكل فئة.

### اختيار اللغة

في أعلى اللعبة يوجد دائماً مبدّل لغة ظاهر: **Deutsch / English / العربية**. يبدّل الواجهة كلها إلى اللغة المختارة، ومع العربية يتحول التخطيط إلى الاتجاه من اليمين إلى اليسار. اختيارك يُحفظ ويبقى بعد إعادة التحميل. المحتوى التعليمي يتكيف أيضاً: الشروحات تظهر أولاً باللغة المختارة، والشروحات العربية تبقى متاحة في كل لغة. هكذا تتعلم باللغة التي تريد التدرب عليها، وترجع إلى العربية عند الحاجة.

### النطق

هذا المستودع لا يحتوي ملفات صوتية. تسجيلات النسخة الأصلية أُنتجت عبر نقطة اتصال غير رسمية، ولا تُنشر هنا لأسباب تتعلق بالترخيص. بدلاً من ذلك تستخدم هذه النسخة نطق الجهاز (`speechSynthesis` في المتصفح) عند توفر صوت ألماني أو إنجليزي مناسب.

### التشغيل

لا حاجة لخطوة بناء. شغّل خادم ويب صغيراً في مجلد المشروع، مثلاً:

```bash
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000` في المتصفح. فتح ملف `index.html` مباشرة يعمل بشكل محدود، لأن المتصفح يمنع عندها تحميل بيانات JSON.

### النشأة والتأليف

الفكرة والتوجيه والاختبار من **كنان العيسى Kenan Alessa**. اقترح اللعبة لاستعداده الشخصي لاختبارات شركات تقنية المعلومات وللتدرب على الألمانية والإنجليزية وتقنية المعلومات، ولعب كل نسخة بنفسه، وطلب تغييرات محددة مثل حوارات قصة أكثر ومشاكل جديدة وتدريب طرفية عملي.

التنفيذ التقني تم بمساعدة ذكاء اصطناعي (Muse، المساعدة «Nori»). يُذكر هذا بصراحة لأن المشروع لا ينبغي أن يُقدَّم ككود كتبه كنان بيده. دوره هو الفكرة وقرارات المنتج واختبار المحتوى والملاحظات من تعلمه الشخصي.

### الترخيص

هذا المستودع مرخّص برخصة MIT (انظر ملف LICENSE).
