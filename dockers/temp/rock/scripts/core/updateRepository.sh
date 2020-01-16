PATH_ROCK=${PATH_ROCK:-/rocha}
cd $PATH_ROCK
git fetch
git reset --hard origin/master
git submodule update --init --recursive
cd ..