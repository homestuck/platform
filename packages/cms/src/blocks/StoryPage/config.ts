import type { Block } from 'payload'

import { BlocksFeature, FixedToolbarFeature } from '@payloadcms/richtext-lexical'

import { richTextField } from '#fields/richText'

import {
  STORY_PAGE_CONTENT_LEXICAL_BLOCK_COMPONENT_PATH,
  STORY_PAGE_FOOTER_LEXICAL_BLOCK_COMPONENT_PATH,
  STORY_PAGE_HEADER_LEXICAL_BLOCK_COMPONENT_PATH,
  STORY_PAGE_LEXICAL_BLOCK_COMPONENT_PATH,
} from './constants'

// const templateSectionDefault =
//   (section: 'header' | 'content' | 'footer') =>
//   async ({ req }: { req: PayloadRequest }) => {
//     const { storyPageTemplate } = await req.payload.findGlobal({
//       depth: 0,
//       overrideAccess: true,
//       select: {
//         storyPageTemplate: {
//           layout: {
//             [section]: true,
//           },
//         },
//       },
//       slug: 'website-templates',
//     })

//     // return websiteTemplates.storyPageTemplate?.layout?.[section] ?? null
//     return null
//   }

export const StoryPageHeader = {
  admin: {
    components: {
      Block: STORY_PAGE_HEADER_LEXICAL_BLOCK_COMPONENT_PATH,
    },
    disableBlockName: true,
  },
  fields: [
    richTextField({
      editorFeaturesOverrides: [
        FixedToolbarFeature({
          applyToFocusedEditor: true,
          disableIfParentHasFixedToolbar: true,
        }),
      ],
      overrides: {
        name: 'content',
        // defaultValue: templateSectionDefault('header'),
      },
    }),
  ],
  interfaceName: 'StoryPageHeaderBlock',
  slug: 'storyPageHeader',
} as const satisfies Block

export const StoryPageContent = {
  admin: {
    components: {
      Block: STORY_PAGE_CONTENT_LEXICAL_BLOCK_COMPONENT_PATH,
    },
    disableBlockName: true,
  },
  fields: [
    richTextField({
      overrides: {
        // defaultValue: templateSectionDefault('content'),
        name: 'content',
      },
    }),
  ],
  interfaceName: 'StoryPageContentBlock',
  slug: 'storyPageContent',
} as const satisfies Block

export const StoryPageFooter = {
  admin: {
    components: {
      Block: STORY_PAGE_FOOTER_LEXICAL_BLOCK_COMPONENT_PATH,
    },
    disableBlockName: true,
  },
  fields: [
    richTextField({
      overrides: {
        name: 'content',
        // defaultValue: templateSectionDefault('footer'),
      },
    }),
  ],
  interfaceName: 'StoryPageFooterBlock',
  slug: 'storyPageFooter',
} as const satisfies Block

export const StoryPage = {
  admin: {
    components: {
      Block: STORY_PAGE_LEXICAL_BLOCK_COMPONENT_PATH,
    },
    disableBlockName: true,
  },
  fields: [
    // {
    //   defaultValue: 'auto',
    //   name: 'containerSize',
    //   type: 'text',
    // },
    // {
    //   fields: [
    //     {
    //       name: 'parentContainerSize',
    //       required: true,
    //       type: 'text',
    //     },
    //     {
    //       name: 'containerSize',
    //       required: true,
    //       type: 'text',
    //     },
    //   ],
    //   label: 'Additional Container Sizes',
    //   name: 'containerSizeOverrides',
    //   type: 'array',
    // },
    richTextField({
      editorFeaturesOverrides: [
        BlocksFeature({
          blocks: [StoryPageHeader, StoryPageContent, StoryPageFooter],
          inlineBlocks: [],
        }),
        FixedToolbarFeature({
          applyToFocusedEditor: true,
          disableIfParentHasFixedToolbar: true,
        }),
      ],
      lexicalEditorOverrides: {
        admin: {
          hideDraggableBlockElement: true,
          hideInsertParagraphAtEnd: true,
        },
      },
      overrides: {
        defaultValue: {
          root: {
            children: [
              {
                fields: {
                  blockName: null,
                  blockType: 'storyPageHeader',
                  richText: null,
                },
                format: '',
                type: 'block',
                version: 2,
              },
              {
                fields: {
                  blockName: null,
                  blockType: 'storyPageContent',
                  richText: null,
                },
                format: '',
                type: 'block',
                version: 2,
              },
              {
                fields: {
                  blockName: null,
                  blockType: 'storyPageFooter',
                  richText: null,
                },
                format: '',
                type: 'block',
                version: 2,
              },
            ],
            direction: null,
            format: '',
            indent: 0,
            type: 'root',
            version: 1,
          },
        },
        name: 'layout',
      },
    }),
  ],
  interfaceName: 'StoryPageBlock',
  slug: 'storyPageBlock',
} as const satisfies Block
