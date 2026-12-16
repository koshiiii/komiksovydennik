import '@fontsource/rubik/400.css'
import '@fontsource/rubik/500.css'
import '@fontsource/rubik/600.css'
import '@fontsource/rubik/700.css'
import '@fontsource/rubik/800.css'

const komika = new FontFace(
  'Komika Title',
  `url(${import.meta.env.BASE_URL}fonts/KomikaTitle-Axis.ttf)`,
)
komika.load().then((font) => document.fonts.add(font))
