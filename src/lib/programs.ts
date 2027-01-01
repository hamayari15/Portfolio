/** The code the developer in the hero types, and its colours. */
export const INK = '#f1ebe4'
export const WORD = '#fb923c'
const TEXT = '#8fd694'

export type Line = [text: string, colour: string][]

/** What he types, one language after another. Each line is a list of [text, colour] pieces. */
export const PROGRAMS: { language: string; file: string; lines: Line[] }[] = [
  {
    language: 'C',
    file: 'main.c',
    lines: [
      [['#include ', WORD], ['<stdio.h>', TEXT]],
      [['int ', WORD], ['main(', INK], ['void', WORD], [') {', INK]],
      [['  int ', WORD], ['n = 5, sum = 0;', INK]],
      [['  while ', WORD], ['(n) sum += n--;', INK]],
      [['  printf(', INK], ['"%d\\n"', TEXT], [', sum);', INK]],
      [['}', INK]],
    ],
  },
  {
    language: 'Java',
    file: 'Project.java',
    lines: [
      [['record ', WORD], ['Project(String name) {', INK]],
      [['  void ', WORD], ['open() {', INK]],
      [['    System.out.println(', INK]],
      [['      "Opening " ', TEXT], ['+ name);', INK]],
      [['  }', INK]],
      [['}', INK]],
    ],
  },
  {
    language: 'Angular',
    file: 'hello.component.ts',
    lines: [
      [['@Component', WORD], ['({ selector: ', INK], ["'hello'", TEXT], [',', INK]],
      [['  template: ', INK], ['`Hi, {{ name }}!`', TEXT]],
      [['})', INK]],
      [['export class ', WORD], ['Hello {', INK]],
      [['  name = ', INK], ["'Mohamed'", TEXT], [';', INK]],
      [['}', INK]],
    ],
  },
]
