"""Make the published measurement table available to the Review interface."""
import csv
import json
from pathlib import Path

def write_review_data(web: Path) -> None:
    with (web / 'public/review/files/benchmark_data.csv').open(newline='', encoding='utf-8') as source:
        rows = [{
            'table': row['table_id'], 'model': row['method'], 'metric': row['metric'],
            'value': float(row['estimate']), 'reported': row['reported_value'],
            'source': row['source_url'], 'locator': row['source_locator'],
        } for row in csv.DictReader(source)]
    figures = json.loads((web / 'public/review/files/figure-sources.json').read_text())
    data = {'measurements': rows, 'figures': {figure['web_asset'].split('.')[0]: figure for figure in figures}}
    (web / 'src/review/data.json').write_text(
        json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
