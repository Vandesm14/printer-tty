import { writeEffectLog } from 'https://deno.land/x/typing@v1.0.0/mod.ts';

const PRINTER = 'Brother_HL_L2395DW_series@BRWA8934A21330D.local';
const PRINT = `lp -o orientation-requested=3 -o print-quality=3 -d ${PRINTER} print.txt`;
const MAX_COLS = 80;

const doPrompt = () => prompt('$');

const run = async () => {
  const file = (await Deno.readTextFile('print.txt')) ?? '';
  let lines = file.split('\n');

  while (true) {
    const input = await doPrompt();
    if (input === 'exit' || !input) break;

    await Deno.writeTextFile('cmd.sh', input);
    const result = Deno.run({
      cmd: ['sh', 'cmd.sh'],
      stdout: 'piped',
      stderr: 'piped',
      stdin: 'piped',
    });

    const p = await result.status();

    const output_string = new TextDecoder().decode(await result.output());
    const error_string = new TextDecoder().decode(await result.stderrOutput());

    const out_string = `$ ${input}\n${output_string + error_string}`.trim();
    // run through each line and if ter line is greater than
    const out_split_lines = out_string
      .split('\n')
      .map((line) => {
        if (line.length > MAX_COLS) {
          const split_lines = [];
          let i = 0;
          while (i < line.length) {
            split_lines.push(line.slice(i, i + MAX_COLS));
            i += MAX_COLS;
          }
          return split_lines;
        }
        return line;
      })
      .flat();

    lines = lines.map(() => '');
    lines.push(...out_split_lines);

    // for (let line of out_split_lines) {
    //   await writeEffectLog(`${line}\n`, 0.1);
    // }

    await Deno.writeTextFile('print.txt', lines.join('\n'));
    await Deno.writeTextFile(
      'out.json',
      JSON.stringify({ string: out_string })
    );
    // await Deno.run({ cmd: PRINT.split(' ') }).status();
  }
};

run();
