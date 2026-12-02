const { faker } = require('@faker-js/faker')
const bannerTextBlock1 = faker.lorem.paragraph()
const bannerTextBlock2 = faker.lorem.paragraph()

module.exports = {
  banner1: {
    archivedbanner: {
      class: 'c-archivedbanner--style1',
      heading: 'This page contains archived content that may not be accessible to people with disabilities.',
      textblock1: bannerTextBlock1,
      textblock2: bannerTextBlock2
    }
  },
  banner2: {
    archivedbanner: {
      class: 'c-archivedbanner--style2',
      heading: 'This group is inactive. Content is not maintained and may not be accessible to people with disabilities.',
      textblock1: bannerTextBlock1,
      textblock2: bannerTextBlock2
    }
  },
  banner3: {
    archivedbanner: {
      class: 'c-archivedbanner--style3',
      heading: 'This page contains archived content that may not be accessible to people with disabilities.',
      textblock1: bannerTextBlock1,
      textblock2: bannerTextBlock2
    }
  }
}
