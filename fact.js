function factorize_number(n, p) {
    while (n !== 1) {
        if (n % p === 0) {
            n /= p
            console.log(p);
        }
        else {
            p += 1
        }
    }
}

n = 133999999
p = 2

factorize_number(n, p)
