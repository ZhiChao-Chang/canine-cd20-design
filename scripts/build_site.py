"""Build the project-results page from checked-in data and React source."""
from pathlib import Path
import argparse
import hashlib
import json
import shutil
import subprocess

from review_data import write_review_data

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'index.html')
    parser.add_argument('--skip-build', action='store_true', help='Package already-built module pages in web/dist')
    args = parser.parse_args()
    snapshot_path = ROOT / 'web/src/data.json'
    snapshot = json.loads(snapshot_path.read_text())
    for name, query in snapshot['queries'].items():
        source = ROOT / 'data/results/display_queries' / (name + '.json')
        rows = json.loads(source.read_text())
        query['rows'] = rows
        query['source']['files'] = [{'name': str(source.relative_to(ROOT)), 'sha256': hashlib.sha256(source.read_bytes()).hexdigest()}]
    snapshot_path.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + '\n')
    write_review_data(ROOT / 'web')
    for module in ('design', 'numbering', 'review'):
        if not args.skip_build:
            subprocess.run(['npm', '--prefix', str(ROOT / 'web'), 'run', 'build', '--',
                            '--mode', module], check=True)
        entry = Path('index.html') if module == 'design' else Path(module) / 'index.html'
        build_root = ROOT / 'web/dist'
        if module != 'design':
            build_root = build_root / module
        source = build_root / entry
        if not source.is_file():
            raise FileNotFoundError(f'Missing module build: {source}')
        destination = args.output if module == 'design' else args.output.parent / entry
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, destination)
        print(f'Built {module}: {destination}')
    shutil.copytree(ROOT / 'web/public/review/files', args.output.parent / 'review/files',
                    dirs_exist_ok=True)


if __name__ == '__main__':
    main()
