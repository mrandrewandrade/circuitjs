# AA Circuit Lab

A classroom-oriented deployment of [CircuitJS](https://github.com/pfalstad/circuitjs1), an electronic circuit simulator that runs entirely in the browser.

The site adds a lightweight lesson toolbar and measured starter circuits for:

- resistors in series;
- resistors in parallel;
- Ohm's law; and
- free circuit building.

The complete CircuitJS editor remains available, including current and voltage visualization, ammeters, scopes, sources, passive components, semiconductors, logic, and export tools.

## Local preview

Serve the repository root with a static web server:

```sh
python -m http.server 8777
```

Then open `http://127.0.0.1:8777/`.

## Upstream and license

The bundled simulator is built from `pfalstad/circuitjs1` version 5.0.6ts at commit `602b43ac2c3b17ca7afcd6a2649ead84bec6054f`. CircuitJS is distributed under the GNU General Public License v2.0 or later. See [COPYING.txt](COPYING.txt).

The classroom wrapper and starter circuits are maintained by Andrew Andrade.
