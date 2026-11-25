import AccordionGroup from "./accordion-group.vue"
import AccordionHeader from "./accordion-header.vue"
import AccordionItem from "./accordion-item.vue"
import AccordionPanel from "./accordion-panel.vue"

export type { AccordionItemProps } from "./accordion-item.vue"

export const Accordion = {
  Group: AccordionGroup,
  Item: AccordionItem,
  Header: AccordionHeader,
  Panel: AccordionPanel,
}
