// Все фото из папки src/assets/photos подхватываются автоматически.
const files = import.meta.glob('../assets/photos/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Подписи по умолчанию для каждой категории
const CATEGORY_CAPTIONS = {
  mommy: 'With Mommy',
  daddy: 'With Daddy',
  family: 'With the whole family',
  grandma: 'With Grandma',
  aunty: 'With Aunty',
  solo: 'Just you, Jasur',
}

// НЕОБЯЗАТЕЛЬНО: свои подписи и категории для конкретных файлов
const DETAILS = {
  'jasur-01.webp': { caption: 'A sunny day with Mommy', category: 'mommy' },
  'jasur-02.webp': { caption: 'A little underwater wonder', category: 'solo' },
  'jasur-03.webp': { caption: 'Birthday wishes with Daddy', category: 'daddy' },
  'jasur-04.webp': { caption: 'Big smiles with Mommy', category: 'mommy' },
  'jasur-05.webp': { caption: 'The birthday boy', category: 'solo' },
  'jasur-06.webp': { caption: 'A special day with Mommy', category: 'mommy' },
  'jasur-07.webp': { caption: 'With the whole family', category: 'family' },
  'jasur-08.webp': { caption: 'Autumn adventures', category: 'solo' },
  'jasur-09.webp': { caption: 'Family breakfast together', category: 'family' },
  'jasur-10.webp': { caption: 'Ready for the road ahead', category: 'solo' },
  'jasur-11.webp': { caption: 'A special day with Daddy', category: 'daddy' },
  'jasur-12.webp': { caption: 'A special day with Grandma', category: 'grandma' },
  'jasur-13.webp': { caption: 'A special day with Aunty', category: 'aunty' },
  'jasur-14.webp': { caption: 'My first birthday with Grandma', category: 'grandma' },
  'jasur-15.webp': { caption: 'Day with family', category: 'family' },
  'jasur-16.webp': { caption: 'Cool day with dad', category: 'daddy' },
  'jasur-17.webp': { caption: 'Here I draw', category: 'solo' },
  'jasur-18.webp': { caption: 'New Year with grandma', category: 'grandma' },
  'jasur-19.webp': { caption: 'A walk with grandma', category: 'grandma' },
  'jasur-20.webp': { caption: 'My second birthday with Grandma', category: 'grandma' },
  'jasur-21.webp': { caption: 'Walking with mom', category: 'mommy' },
  'jasur-22.webp': { caption: 'I m in the area here', category: 'solo' },
  'jasur-23.webp': { caption: 'Here I am brushing my teeth with my dad.', category: 'daddy' },
}

const photos = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => {
    const filename = path.split('/').pop()
    const base = filename.replace(/\.[^.]+$/, '')
    const tag = base.split('-').pop().toLowerCase() // jasur-11-mommy -> "mommy"
    const tagCategory = CATEGORY_CAPTIONS[tag] ? tag : null

    const category = DETAILS[filename]?.category ?? tagCategory ?? 'solo'
    const caption = DETAILS[filename]?.caption ?? CATEGORY_CAPTIONS[category]

    return { src, caption, category }
  })

export default photos