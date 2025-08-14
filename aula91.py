# Generator functions em python
# Toda funçção que tem o yield são chamadas de generate functions

def generator(n=0):
    yield 1 # Pausar
    print('Continuando...')
    yield 2 # Pausar
    print('Mais uma...')
    yield 3
    print('Vou terminar')
    return 'Acabou'

gen = generator(n=0)
# print(next(gen)) # Roda até o primeiro yield
# print(next(gen)) # Continua rodando até o segundo yield 
# print(next(gen))
# print(next(gen))

for n in gen:
    print(n)

def generator(n=0, maximum=10):
    while True:
        yield n

        n += 1
        
        if n >= maximum:
            return


gen = generator(maximum=8)
# print(next(gen))
# print(next(gen))

for n in gen:
    print(n)