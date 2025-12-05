    import TelegramBot from "node-telegram-bot-api";
import { config } from "dotenv";
config()

const TOKEN = process.env.BOT_TOKEN
const bot = new TelegramBot(TOKEN, { polling: true })

bot.on('message', (msg) => {
    const text = msg.text
    const firstName = msg.chat.first_name
    const chatId = msg.chat.id

    if (text == "/start") {
        bot.sendMessage(chatId, `👋 Assalomu alaykum!

📌 Ushbu bot yordamida siz Ismlarning ma’nosini bilib olishingiz mumkin. ✨

💌 Boshlash uchun siz mano'sini bilmoqchi bo'lgan ismni menga yuboring!`)
    }
    else if (text == "Zubayr" || text == "zubayr") {
        bot.sendMessage(chatId, `🦁 Zubayr

Kuchli, qudratli, aqilli, dono, idrokli, zehnli, baquvvat, bilagida kuchi bor. 
📜 Abu Abdulloh az-Zubayr ibn Avvam al-Kurashi (594 - 656) - payg‘ambarimiz Muhammad (sollallohu alayhi vasallam)ning amakivachchasi (Safiya payg‘ambarning xolasining o‘g‘li) va xalifa Ali, shuningdek Xadichaning jiyani.
🔹 Shakllari: Zubayrbek, Zubayrxon, Zubayrjon.`)
    } 
    else if (text == "Mustafo" || text == "mustafo") {
        bot.sendMessage(chatId, `⭐ Mustafo

Tanlangan, saralab olingan, dovyurak. Bu nom Muhammad SAVning siyratlaridan biridir.
🔹 Shakllari: Mustafoqul, Mirmustafo, Muhammadmustafo.`)
    } 
    else if (text == "Muhammad" || text == "muhammad") {
        bot.sendMessage(chatId, `🌙 Muhammad

Maqtovga, olqishlarga sazovor. 
📜 Payg‘ambarimiz Muhammad sollallohu alayhi vasallamning (Muhammad ibn Abdulloh, 570 yoki 571 Makka - 632, Madina) muborak ismlari. Muhammad Payg‘ambar (sollallohu alayhi vasallamning) Allohning eng yaqin do‘sti, kamtarin, dunyoga kelgan eng so‘nggi payg‘ambardir.
🔹 Shakllari: Muhammadbek, Muhammadjon, Nurmuhammad.`)
    } 
    else if (text == "Ali" || text == "ali") {
        bot.sendMessage(chatId, `🏛️ Ali

Eng yuksak, eng ulug‘, oliy, yuqori martabali. Bu nom Muhammad payg‘ambarning kuyovi, to‘rtinchi xalifaning ismidir.
🔹 Shakllari: Mirali, Alijon, Alibek, Alixon, Erali, Saidali, Mirzoali, Norali, Boyali, Jonali, Yorali, Madali, Og‘ali, Sirali, Nurali, Elali, Oyali, Aliboy, Eshali, Aliyor.`)
    } 
    else if (text == "Muhammadyusuf") {
        bot.sendMessage(chatId, `🕊️ Muhammadyusuf

Muhammad - maqtovga, olqishlarga sazovor. 
📜 Muhammad payg‘ambar (sollallohu alayhi vasallam)ning ismi. Yusuf - qadimiy yahudiycha nom, Iosifning (Ya’qub payg‘ambar o‘g‘li) arabcha shakli. Ma’nosi: o‘sgan, ko‘paygan.
🔹 Shakllari: Muhammad, Yusuf, Muhammadyusufbek.`)
    }
    else if (text == "Umar") {
        bot.sendMessage(chatId, `🌿 Umar

Mangu barhayot, yashaydigan. Bu nom Umar ibn Hattobning ismi bo‘lib, “choryorlar“ deb ataluvchi 4 halifaning ikkinchisidir.
🔹 Shakllari: Umarbek, Umarjon, Umarxon, Saidumar.`)
    }
    else if (text == "Zayd") {
        bot.sendMessage(chatId, `🌸 Zayd

Tuhfa, in’om yoki ko‘payish, qo‘shilish.
🔹 Qar. Zaydulla.`)
    }
    else if (text == "Ayub") {
        bot.sendMessage(chatId, `💧 Ayub

O‘kinuvchi, afsuslanuvchi, pushaymon qiluvchi. Bu ism Ayyub payg‘ambarning nomidir. 
🔹 Shakllari: Ayyub, Ayubxon, Ayubbek, Mirayub, Ayubjon.`)
    }
    else if (text == "Abubakr ") {
        bot.sendMessage(chatId, `🌟 Abubakr

Aynan: "bo‘taloqning onasi" yoki aybsiz, gunohsizning, rostgo‘yning otasi. Ba’zilar Abubakr ismi "Tong otasi " deb izohlaydi. 
🔹 Shakllari: Abubakir, Bakir, Bakirullo, Abubakrxon.`)
    }
    else if (text == "Imron") {
        bot.sendMessage(chatId, `🌳 Imron

Tiriklik, barhayotlik, boqiylik, uzoq umr ko‘ruvchi, imonli, e’tiqodli, jasur, ko‘p yashovchi. Qur’onda Maryamning otasining ismi hamda Isoning bobosining nomi bo‘lgan.
🔹 Shakllari: Imronbek, Imronxon, Nurimron, Imronshoh, Imronali, Imronjon.`)
    }
    else if (text == "Muhammadali") {
        bot.sendMessage(chatId, `🕌 Muhammadali

Muhammad (sollallohu alayhi vasallam) oliy martabali, yuksalgan, ulug‘vordir. Muhammad va Ali ularning kuyovlari, dinimizdagi 4-xalifaning ismi.
🔹 Shakllari: Alimuhammad, Muhammadalixon.`)
    }
    else if (text == "Usmon") {
        bot.sendMessage(chatId, `⚔️ Usmon

Siniqchi, singanlarni davolovchi, shikastband yoki og‘ir, bosiq, mard, jasur. Bu nom Usmon ibn Affon (614-656 yillar) choryorlar deb yuritiluvchi halifalarning uchinchisining ismi.
🔹 Shakllari: Usmonali, Usmonjon, Usmonbek, Usmonxon, Usmonboy, Usmonshoh, Madusmon.`)
    }
    else if (text == "Abdulloh") {
        bot.sendMessage(chatId, `🙏 Abdulloh

Allohning quli, suyukli bandasi. Muhammad (sollallohu alayhi vasallam)ning otalarining ismi.
🔹 Shakllari: Abdulla, Abdullajon, Abdullaxon, Mirabdulla.`)
    }
    else if (text == "Muhammadyasin") {
        bot.sendMessage(chatId, `💫 Muhammadamin

Muhammad (sallolohu alayhi vasallam)ga sodiq, ishnochli, sadoqatlidir.
🔹 Shakllari: Muhammadaminxon, Muhammadaminbek, Muhammadaminjon.`)
    }
    else if (text == "Ibrohim") {
        bot.sendMessage(chatId, `✨ Ibrohim

"Injil "dagi Avrazm ismining arabcha shakli bo‘lib, "xalqlar otasi" ma’nosini anglatadi. Rivoyatlarga ko‘ra, Ibrohimning Ishoq va Ismoil degan o‘g‘illari bo‘lgan. Ishoqdan yahudiylar xalqi, Ismoildan esa arablar tarqalgan.
🔹 Shakllari: Ibrohimbek, Ibrohimjon, Ibrohimmirzo, Ibrohimhalil, Ibrohimqul, Ibrohimxo‘ja, Matibrohim, Muhammadibrohim, Saidibrohim.`)
    }
    else if (text == "Samir") {
        bot.sendMessage(chatId, `🎶 Samir

Suhbatdosh, hamsuhbat, dilkash inson yoki suvsardek qimmatli, qadrli, e’zozli.
🔹 Shakllari: Samirbek, Samirjon, Samirboy, Samirali, Samirxon.`)
    }
    else if (text == "Firdavs") {
        bot.sendMessage(chatId, `🌺 Firdavs

Bog‘, ko‘kalamzor, jannat bog‘i, jannat, sakkizinchi jannat nomi.
🔹 Shakllari: Firdavsbek, Firdavsxon.`)
    }
    else if (text == "Behruz") {
        bot.sendMessage(chatId, `🎉 Behruz

Baxtli saodatli kunda, shodiyonada tug‘ilgan bola yoki bu bola tug‘ilgan kun oilaga, yaqinlariga quvonch, shodlik olib kelgan.
🔹 Shakllari: Behruzbek, Behruzjon, Behruzxon.`)
    }
    else if (text == "Bilol") {
        bot.sendMessage(chatId, `🌙 Bilol

Uch kunlik oy, yangi tug‘ilgan oy, (Hilol) yoki sog‘lom bola. Payg‘ambar Muhammad (sollallohu alayhi vasallam)ning sahobalaridan biri bo‘lgan.
🔹 Shakllari: Bilolbek, Bilojon, Bilolali, Bilolboy, Bilolxon, Saidbilol, Bilolmirzo.`)
    }
    else if (text == "Aziz") {
        bot.sendMessage(chatId, `💎 Aziz

Qadrli, qimmatli, tabarruk, hurmatli yoki qudratli, qimmatli, noyob. Alloh nomi ila bog‘liq.
🔹 Shakllari: Azizbek, Azizjon, Miraziz, Saidaziz, Shoaziz, Azizxon, Azizmirzo.`)
    }
    else if (text == "Amir") {
        bot.sendMessage(chatId, `👑 Amir

Hokim, hukmron, yo‘lboshchi yoki Amr - hayot, tiriklik.
🔹 Shakllari: Amiriddin, Amirullo, Amirbek, Amirxon, Amirjon.`)
    }
    else if (text == "Kamron") {
        bot.sendMessage(chatId, `🌞 Kamron

Baxtga elituvchi, baxt keltiruvchi. Odamlarni xushnud qilib, quvonch ulashuvchi.
🔹 Shakllari: Kamronbek, Kamronjon, Kamronxon.`)
    }
    else if (text == "Yasin") {
        bot.sendMessage(chatId, `🕊️ Yasin

Iymonli, e’tiqodli bo‘lsin, din yuragida bo‘lsin ma’nosida ham qo‘yiladi. Qur’oni Karimda keltirilgan "Yosin" surasiga (Qur’onning yuragi) nisbat olib qo‘yilgan.
🔹 Shakllari: Yosin, Yasinbek, Yasinjon, Yasinboy, Yosinxon, Aliyosin, Yosinali.`)
    }
    else if (text == "Shohruh") {
        bot.sendMessage(chatId, `♟️ Shohrux

Shohlar avlodidek viqorli, kelishgan, chiroyli yoki shaxmatdagi shoh figurasi ruhi (ladya, to‘ra). Rivoyatga ko‘ra, Temur shaxmat o‘ynab o‘tirganida o‘g‘li tug‘ilganini eshitadi va unga Shohrux deb ism beradi.
🔹 Shakllari: Shohruxxon, Shohruxbek, Shohruxjon.`)
    }
    else if (text == "Islom") {
        bot.sendMessage(chatId, `🕌 Islom

Aynan: O‘zini Allohning ixtiyoriga topshirish, itoatkor. Islomga bo‘ysungan. Mo‘min. musulmon. Payg‘ambarimiz Muhammad (sallolohu alayhi vasallam) olib kelgan din nomi.
🔹 Shakllari: Islombek, Islomjon, Islomxon, Islomali, Islomnur, Islomsho, Islomqul, Mirislom, Nurislom, Dinislom, Hojiislom, Saidislom, Islomiddin, Shohislom, Shoislom, Islomxo‘ja, Islommirzo.`)
    }
    else if (text == "Halid") {
        bot.sendMessage(chatId, `🔥 Halid

Jannatda mangu qoluvchi.`)
    }
    else if (text == "Abdurahmon") {
        bot.sendMessage(chatId, `💖 Abdurahmon

O‘ta mehribon va mehrli Zotning quli, ya’ni Allohning quli.
🔹 Shakllari: Rahmonjon, Rahmonali, Shoabdurahmon, Mirabdurahmon, Rahmonbek.`)
    }
    else if (text == "Javohir") {
        bot.sendMessage(chatId, `💎 Javohir

Qimmatbaho toshlar, zebu-ziynatlar egasi, boy-badavlat bo‘lsin yoki javohir toshidek bebaho, qimmatli.
🔹 Shakllari: Javohirbek, Javohirjon, Mirjavohir, Javohirxon, Javohirmirzo.`)
    }
    else if (text == "Mironshoh") {
        bot.sendMessage(chatId, `👑 Mironshoh

Amirlar shohi, amirlarning sardori, yetakchisi, yo‘lboshchisi.
🔹 Shakllari: Miron, Mironbek.`)
    }

    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }
    else if (text == "") {
        bot.sendMessage(chatId, ``)
    }




})




console.log("bot ishga tushdi!");