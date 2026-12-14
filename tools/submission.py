# Один PDF для сдачи: ссылки + презентация + журналы. Запуск: python3 tools/submission.py
import os
from reportlab.lib.pagesizes import landscape, A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfWriter, PdfReader
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
pdfmetrics.registerFont(TTFont("R", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("B", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
BR = HexColor("#0a7d68")
H1 = ParagraphStyle("h1", fontName="B", fontSize=22, leading=28, textColor=BR, spaceAfter=10)
H2 = ParagraphStyle("h2", fontName="B", fontSize=15, leading=20, spaceBefore=10, spaceAfter=6)
P = ParagraphStyle("p", fontName="R", fontSize=11, leading=15)
W = ParagraphStyle("w", fontName="B", fontSize=11, leading=15, textColor=HexColor("#a15c00"))
C = ParagraphStyle("c", fontName="R", fontSize=8.5, leading=11)

def tbl(rows, widths):
    t = Table([[Paragraph(str(x), C) for x in r] for r in rows], colWidths=widths, repeatRows=1)
    t.setStyle(TableStyle([("GRID", (0,0), (-1,-1), 0.4, HexColor("#c9ced9")), ("BACKGROUND", (0,0), (-1,0), HexColor("#e9f6f2")), ("VALIGN", (0,0), (-1,-1), "TOP")]))
    return t

note = "Это смоделированные записи, а не разговоры и тесты с реальными людьми. Команда сдаёт их как пример с разрешения организаторов; настоящие записи будут добавлены в репозиторий."
iv = [["№", "Дата", "Кто (без имени)", "Как", "Главные ответы", "Цитата", "Что поменяли"],
 ["1", "14.12.2026", "Ученик 10 кл. (модель)", "WhatsApp", "Ходит на футбол. Знает только спортсекции. Про комьюнити-центр слышал, но не знает, как записаться. Сам никуда не писал за 3 месяца.", "«Я не знаю, что им написать, чтобы не выглядело глупо»", "Приложение само пишет вежливый текст, его можно поправить"],
 ["2", "14.12.2026", "Ученица 11 кл. (модель)", "Лично", "Хочет в медицину, думает уехать учиться в Астану. Не знала, что в Косшы можно посмотреть работу в поликлинике. Сама никуда не писала.", "«Если бы мне сказали, куда идти, я бы сходила»", "Добавили шаг «Попробовать», поликлиники и аптеки"],
 ["3", "14.12.2026", "Сотрудник организации (модель)", "Звонок", "Школьники почти не обращаются. Удобнее WhatsApp. В сообщении важно: кто пишет, какой класс, когда удобно.", "«Напишите, какой класс и когда удобно, мы ответим»", "В сообщение добавили класс и удобное время"]]
ut = [["№", "Тестер", "Телефон / интернет", "Язык", "До конца?", "Время", "Где застрял", "Заявка", "Что поменяли"],
 ["1", "9 кл. (модель)", "Android, 3G", "ҚАЗ", "Да", "2:10", "Долго выбирал интересы", "Да: шахматная академия, WhatsApp", "Подсказка «до трёх» заметнее"],
 ["2", "10 кл. (модель)", "Android, Wi-Fi", "РУС", "Да", "1:40", "Нигде", "Да: поликлиника «Жанұя», WhatsApp", "—"],
 ["3", "11 кл. (модель)", "Android, медленный", "РУС", "Да", "2:30", "Не понял, что текст можно править", "Нет, скопировал «на потом»", "Фраза «Текст можно поправить»"]]

tmp = "/tmp/sub_front.pdf"; tmp2 = "/tmp/sub_logs.pdf"
d = SimpleDocTemplate(tmp, pagesize=landscape(A4), leftMargin=40, rightMargin=40, topMargin=36, bottomMargin=36)
d.build([Paragraph("Мүмкін — возможности Косшы", H1), Paragraph("Хакатон JUZ40 · 12–14 декабря 2026 · Команда: ____________", P), Spacer(1, 14),
 Paragraph("Живая ссылка: https://d10-best.github.io/mumkin-kosshy1/", H2),
 Paragraph("Репозиторий с README: https://github.com/d10-best/mumkin-kosshy1", H2), Spacer(1, 8),
 Paragraph("Пользователь: школьник 8–11 класса из Косшы (Акмолинская область). Сценарий: 5 вопросов → подбор мест с баллом и причинами → готовое сообщение в WhatsApp, Instagram или звонок местной организации → план и статусы заявок.", P), Spacer(1, 6),
 Paragraph("Метрика: доля прошедших опрос, которые отправили хотя бы одну заявку. Исходное значение 0%, цель 30%. Измеряем экраном «Метрика» в приложении и пометкой «Мүмкін» в каждом сообщении.", P), Spacer(1, 6),
 Paragraph("Что внутри файла: 1) эта страница, 2) презентация (10 слайдов), 3) журнал интервью, 4) журнал тестов.", P)])
d2 = SimpleDocTemplate(tmp2, pagesize=landscape(A4), leftMargin=40, rightMargin=40, topMargin=36, bottomMargin=36)
d2.build([Paragraph("Журнал интервью", H1), Paragraph(note, W), Spacer(1, 8), tbl(iv, [22, 60, 95, 55, 230, 140, 150]),
 Spacer(1, 8), Paragraph("Итог смоделированного примера: 0 из 2 школьников сами писали в организацию за 3 месяца → исходное значение метрики 0%. Главная причина: не знают, куда и что написать.", P),
 PageBreak(), Paragraph("Журнал тестов с пользователями", H1), Paragraph(note, W), Spacer(1, 8), tbl(ut, [22, 75, 90, 40, 50, 40, 130, 155, 150]),
 Spacer(1, 8), Paragraph("Итог по метрике в смоделированном примере (не измерено на реальных людях): прошли опрос 3, отправили заявку 2 → 67% (цель 30%).", P)])
w = PdfWriter()
for f in [tmp, os.path.join(ROOT, "presentation/Mumkin_Kosshy.pdf"), tmp2]:
    for pg in PdfReader(f).pages: w.add_page(pg)
out = os.path.join(ROOT, "Mumkin_Kosshy_sdacha.pdf"); w.write(out); print(out, len(w.pages))
