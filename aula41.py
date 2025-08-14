# while/else

string = 'Valor qualquer'

i = 0

while i < len(string):
    letra = string[i]

    if letra == ' ':
        break

    print(letra)
    i += 1

    # break

else:
    # print('Foi executado')
    print('Nao encontrei um espaco')