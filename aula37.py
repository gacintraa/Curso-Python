# while pt4

contador = 0

while contador <= 100:
    # continue # se o continue estivesse antes ele ia gerar um looping
    contador += 1
    
    if contador == 6:
        print('Nao tem 6')
        continue # o continue ele volta para o comeco do while
        # assim ele pula o 6 pois o print esta depois
        # sempre funciona pro while mais perto

    if contador >= 10 and contador <= 27:
        print('Nao vou mostrar o ', contador)
        continue

    print(contador)


    
    if contador == 40:
        break


print('Acabou') 
