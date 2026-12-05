const instructionMap = [
  {
    match: (st: string) => st.includes('*'),
    handle: (val: number, str: string) => val * Number(str.replace('*', ""))
  }, {
    match: (st: string) => st.includes('/'),
    handle: (val: number, str: string) => val / Number(str.replace('/', ""))
  },
  {
    match: (st: string) => st.includes('bksp'),
    handle: (val: number, _str: string) => {
      const section = `${val}`.slice(0, `${val}`.length - 1)
      return Number(section || 0)
    }
  }, {
    match: (st: string) => st.includes('oct'),
    handle: (val: number, _str: string) => Number((val).toString(8))
  }, {
    match: (st: string) => st.includes('->'),
    handle: (val: number, str: string) => {
      const [from, to] = str.split('->');
      return Number(`${val}`.replace(new RegExp(`${from}`,'gi'), to))
    }
  }
  , {
    match: (st: string) => !isNaN(Number(st)),
    handle: (val: number, str: string) => Number(`${val}${str}`)
  },
]

const prepareData = (inputString: string) => {
  const buttons = inputString.split(/\s/g).filter(Boolean).map(instr => instr.replace(/\[|\]/g, ""));
  return buttons;
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const data = prepareData(inputString);
  const res: Record<number, boolean> = {}
  
  data.forEach(button1 => {
    const instr1 = instructionMap.find(instr => instr.match(button1))
    const r1 = Math.floor(instr1?.handle(0, button1) || 0)
    res[r1] = true
    data.forEach(button2 => {
      const instr2 = instructionMap.find(instr => instr.match(button2))
      const r2 = Math.floor(instr2?.handle(r1, button2) || 0)
      res[r1] = true
      data.forEach(button3 => {
        const instr3 = instructionMap.find(instr => instr.match(button3))
        const r3 = Math.floor(instr3?.handle(r2, button3) || 0)
        res[r3] = true
      })
    })
  })
  console.log(Object.keys(res))
return Object.keys(res).reduce((sum,acc)=>sum + Number(acc),0)

};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
};