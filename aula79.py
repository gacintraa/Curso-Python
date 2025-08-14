# Exemplo de uso dos sets

letras = set()

while True: 
    letra = input('Digite: ')
    letras.add(letra)

    if 'l' in letras:
        print('Acertou')
        break

    print(letras)

# Não diferencia maiúsculo de minúsculo

