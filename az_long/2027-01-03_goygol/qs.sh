# qs.sh name t1,t2..  contact sheet
rm -f work/q/*; python3 film.py still $2 && montage work/q/*.jpg -resize ${3:-660}x -tile ${4:-3}x -geometry +3+3 work/$1.jpg
